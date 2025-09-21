
import { z } from 'zod'
import { Either, makeLeft, makeRight } from '@/shared/either'
import { formatZodError } from '../utils'
import { schema } from '@/infra/db/schemas'
import { db } from '@/infra/db'

const registerAccessInput = z.object({
  id: z.string()
})

type Input = z.input<typeof registerAccessInput>

type Output = {
  success: boolean
}

type CreateLinkError = { message: string }

export async function registerAccess(
  input: Input
): Promise<Either<CreateLinkError, Output>> {
  try {
      const result = registerAccessInput.safeParse(input);

      if (!result.success) {
        const formattedError = formatZodError(result.error);
        return makeLeft({ message: formattedError[0].message ?? 'Ocorreu um erro' })  
      }

      const { id } = result.data;
      
      const link = await db.query.link.findFirst({
        where: (link, { eq }) => eq(link.id, id),
      });

      if (!link) {
        return makeLeft({ message: 'Link inexistente' });
      }

      await db.insert(schema.linkAccesses).values({
        linkId: link.id,
        accessedAt: new Date()
      });

      return makeRight({ success: true })
  }
  catch(err) {
      return makeLeft({ message: 'Ocorreu um erro ao criar o link' })
  }
}
