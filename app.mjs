import express from "express"
import { connectDB } from "./config/dbConfig.mjs"
import superHeroRoutes from "./routes/superHeroRoutes.mjs"

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

connectDB()

const loggerMiddleware = (req, res, next) => {
  console.log(`Request received: ${req.method} ${req.url}`)
  next(); // pasa el control al siguiente middleware o ruta
}

app.use(loggerMiddleware);

app.use("/api", superHeroRoutes)

app.use((req, res) => {
  res.status(404).send({ mensaje: "Ruta no encontrada" })
})

app.listen(PORT, () => {
  console.log("Servidor escuchando en el puerto " + PORT)
})