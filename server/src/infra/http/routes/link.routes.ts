
import { createLink } from '@/app/functions/create_link'
import { deleteLink } from '@/app/functions/delete_link'
import { exportsLinksCSV } from '@/app/functions/export_csv'
import { getOriginalUrl } from '@/app/functions/get_original_url'
import { listLink } from '@/app/functions/list_link'
import { registerAccess } from '@/app/functions/register_access'
import { isLeft, unwrapEither } from '@/shared/either'
import type { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'

export const LinkRoutes: FastifyPluginAsyncZod = async server => {
  server.post(
    '/link',
    {
      schema: {
        summary: 'Create Link',
        tags: ['link'],
        body: z.object({
          originalUrl: z.string(),
          shortUrl: z.string()
        })
      },
    },
    async (request, reply) => {
      const { originalUrl, shortUrl } = request.body

      const result = await createLink({
        originalUrl,
        shortUrl
      })

      if (isLeft(result)) {
        return reply.status(400).send({ message: result.left.message })
      }

      return reply.status(200).send({ success: true })
    }
  ),
  server.delete(
    '/link/:id',
    {
      schema: {
        params: z.object({
          id: z.string()
        }),
      },
    },
    async (request, reply) => {
   
      const { id } = request.params
     
      const result = await deleteLink({
        id
      })

      if (isLeft(result)) {
        return reply.status(400).send({ message: result.left.message })
      }

      return reply.status(201).send({ success: true })
    }
  ),
  server.get(
    '/link',
    {},
    async (request, reply) => {
  
      const result = await listLink();
      const links = unwrapEither(result);
      return reply.status(201).send(links)
    }
  ),
  server.post(
    '/link/getOriginalUrl',
    {
      schema: {
        body: z.object({
          shortUrl: z.string()
        }),
      },
    },
    async (request, reply) => {
      const { shortUrl } = request.body;
      const result = await getOriginalUrl({shortUrl});
      if (isLeft(result)) {
        return reply.status(400).send({ message: result.left.message })
      }
      const { id, originalUrl } = unwrapEither(result);
      return reply.status(201).send({ id, originalUrl })

    }
  ),
  server.get(
    '/link/registerAccess/:id',
    {
      schema: {
        params: z.object({
          id: z.string()
        }),
      },
    },
    async (request, reply) => {
   
      const { id } = request.params;
      const result = await registerAccess({id});
      if (isLeft(result)) {
        return reply.status(400).send({ message: result.left.message })
      }
      return reply.status(201).send({ success: true })

    }
  ),
  server.post(
    '/link/export',
    {},
    async (request, reply) => {

      const result = await exportsLinksCSV();
      const resultUnwraped = unwrapEither(result);
      return reply.status(200).send(resultUnwraped)
    }
  )

}
