
import { z } from 'zod'
import { Either, makeLeft, makeRight } from '@/shared/either'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { eq } from 'drizzle-orm'

const deleteLinkInput = z.object({
  id: z.string()
})

type Input = z.input<typeof deleteLinkInput>

type Output = {
  success: boolean
}

type DeleteLinkError = { message: string }

export async function deleteLink(
  input: Input
): Promise<Either<DeleteLinkError, Output>> {

  const result = deleteLinkInput.safeParse(input);

 

  if (!result.success) {
    return makeLeft({ message: 'ID inválido' })  
  }

  const { id } = input

  await db.delete(schema.linkAccesses).where(eq(schema.linkAccesses.linkId, id));

 
  const deleted = await db
  .delete(schema.link)
  .where(eq(schema.link.id, id))
  .returning();
  
  if (deleted.length === 0) {
    return makeLeft({ message: 'Link não encontrado' })
  }

  return makeRight({ success: true })
}
