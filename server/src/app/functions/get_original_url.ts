
import { z } from 'zod'
import { Either, makeLeft, makeRight } from '@/shared/either'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { formatZodError } from '../utils'


const getOriginalUrlInput = z.object({
  shortUrl: z.string()
    .regex(/^[a-zA-Z0-9_-]{3,50}$/, {
      message: "O shortUrl deve ter de 3 a 50 caracteres (apenas letras, números, - ou _)",
    }),
})

type Input = z.input<typeof getOriginalUrlInput>


type Output = {
  id: string;
  originalUrl: string;
}

type GetOriginalUrlError = { message: string }

export async function getOriginalUrl(input: Input): Promise<Either<GetOriginalUrlError, Output>> {

  try {
    
    const result = getOriginalUrlInput.safeParse(input);
    
    if (!result.success) {
     const formattedError = formatZodError(result.error);
     return makeLeft({ message: formattedError[0].message ?? 'Ocorreu um erro' })  
    }

    const { shortUrl } = result.data;

    const link = await db.query.link.findFirst({
      where: (link, { eq }) => eq(link.shortUrl, shortUrl),
    });

    if (!link) {
      return makeLeft({ message: 'Link curto não encontrado' })
    } 

    
    return makeRight({ id: link.id, originalUrl: link.originalUrl })
  }
  catch(err){
    return makeLeft({ message: 'Ocorreu um erro ao retornar a url original' })
  }
}
