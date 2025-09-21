
import { Either, makeLeft, makeRight } from '@/shared/either'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { sql, eq } from 'drizzle-orm'


type Output = {
  links: Array<{
    id: string
    originalUrl: string
    shortUrl: string,
    totalAccesses: number
  }>
}

type ListLinkError = { message: string }

export async function listLink(): Promise<Either<ListLinkError, Output>> {

  try {
    const result =  await db
      .select({
        id: schema.link.id,
        originalUrl: schema.link.originalUrl,
        shortUrl: schema.link.shortUrl,
        totalAccesses: sql<number>`COUNT(${schema.linkAccesses.id}) as total_access`,
      })
      .from(schema.link)
       .leftJoin(schema.linkAccesses, eq(schema.link.id, schema.linkAccesses.linkId))
        .groupBy(schema.link.id)


    return makeRight({ links: result })
  }
  catch(err){
    return makeLeft({ message: 'Ocorreu um erro ao listar os links' })
  }
}
