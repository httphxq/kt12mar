const path = require('path')
const fastify = require('fastify')({ logger: true })
const fastifyStatic = require('@fastify/static')

fastify.register(fastifyStatic, {
  root: path.join(__dirname, 'public')
})

fastify.get('/api', async (request, reply) => {
  return { message: 'Запрос прошел успешно' }
})

const start = async () => {
  try {
    await fastify.listen({ port: 3000 })
    console.log('Server running on http://localhost:3000')
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()