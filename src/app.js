import express from 'express'
import mongoose from 'mongoose'
import { config } from './config/index.js'
import productsRouter from './routes/products.router.js'
import usersRouter from './routes/users.router.js'

const app = express()

app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenido a ShipNow API'
  })
})

app.use('/api/products', productsRouter)
app.use('/api/users', usersRouter)

async function startServer() {
  try {
    await mongoose.connect(config.mongoUri)
    console.log('Conectado a MongoDB')
    app.listen(config.port, () => {
      console.log(`Servidor ShipNow ejecutándose en el puerto ${config.port}`)
    })
  } catch (error) {
    console.error('Error al conectar a MongoDB:', error.message)
    process.exit(1)
  }
}

startServer()
