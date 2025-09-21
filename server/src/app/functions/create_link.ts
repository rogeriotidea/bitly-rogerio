
import { z } from 'zod'
import { Either, makeLeft, makeRight } from '@/shared/either'
import { formatZodError } from '../utils'
import { schema } from '@/infra/db/schemas'
import { db } from '@/infra/db'

const createLinkInput = z.object({
  originalUrl: z.string().url("A URL original precisa ser válida"),
  shortUrl: z.string()
    .regex(/^[a-zA-Z0-9_-]{3,50}$/, {
      message: "O link encurtado deve ter de 3 a 50 caracteres (apenas letras, números, - ou _)",
    }),
})

type Input = z.input<typeof createLinkInput>

type Output = {
  success: boolean
}

type CreateLinkError = { message: string }

export async function createLink(
  input: Input
): Promise<Either<CreateLinkError, Output>> {
  try {
      const result = createLinkInput.safeParse(input);

      if (!result.success) {
        const formattedError = formatZodError(result.error);
        return makeLeft({ message: formattedError[0].message ?? 'Ocorreu um erro' })  
      }

      const { originalUrl, shortUrl } = result.data;

      const existingLink = await db.query.link.findFirst({
        where: (link, { eq }) => eq(link.shortUrl, shortUrl),
      });

      if (existingLink) {
        return makeLeft({ message: 'Este link encurtado já está em uso' });
      }

      await db.insert(schema.link).values({
        originalUrl,
        shortUrl
      });


      return makeRight({ success: true })
  }
  catch(err) {
    console.log(err);
    
      return makeLeft({ message: 'Ocorreu um erro ao criar o link' })
  }
}
