
import { db, pg } from '@/infra/db'
import { pipeline } from 'node:stream/promises'
import { schema } from '@/infra/db/schemas'
import { type Either, makeRight } from '@/shared/either'
import { stringify } from 'csv-stringify'
import { sql, eq } from 'drizzle-orm'
import { PassThrough, Transform } from 'stream'
import { uploadFileToStorage } from '../storage/upload-file-to-storage'

type ExportsUploadsOutput = {
  reportUrl: string
}

export async function exportsLinksCSV(): Promise<Either<never, ExportsUploadsOutput>> {

    const { sql: query, params } = db
    .select({
        id: schema.link.id,
        original_url: schema.link.originalUrl,
        short_url: schema.link.shortUrl,
        created_at: schema.link.createdAt,
        total_access: sql<number>`COUNT(${schema.linkAccesses.id}) as total_access`,
    })
    .from(schema.link)
    .leftJoin(schema.linkAccesses, eq(schema.link.id, schema.linkAccesses.linkId))
    .groupBy(schema.link.id)
    .toSQL();

    const cursor = pg.unsafe(query, params as string[]).cursor(2)


    const csv = stringify({
        delimiter: ',',
        header: true,
        columns: [
        { key: 'original_url', header: 'URL Original' },
        { key: 'short_url', header: 'URL encurtada' },
        { key: 'total_access', header: 'Total de Acessos' },
        { key: 'created_at', header: 'Data Criacao' },
        ],
    })



    const uploadToStorageStream = new PassThrough()

    const convertToCsvPipeline = pipeline(
        cursor,
        new Transform({
        objectMode: true,
        transform(chunks: unknown[], encoding, callback) {
            for (const chunk of chunks) {
            this.push(chunk)
            }
            callback()
        },
        }),
        csv,
        uploadToStorageStream
    )



    const uploadToStorage = uploadFileToStorage({
        contentType: 'text/csv',
        folder: 'downloads',
        fileName: `${new Date().toISOString()}.csv`,
        contentStream: uploadToStorageStream,
    })

    const [{ url }] = await Promise.all([uploadToStorage, convertToCsvPipeline])

    return makeRight({ reportUrl: url })
}
