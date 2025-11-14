import express from "express"
import {obtenerSuperHeroePorIdController,
  obtenerTodosLosSuperheroesController,
  obtenerSuperheroesMayoresDe30Controller,
  buscarSuperheroesPorAtributoController,
  agregarSuperheroeController,
  actualizarSuperheroeController,
  eliminarDevolverSuperHeroePorIdController,
  eliminarDevolverSuperHeroePorNombreSuperHeroeController
} from "../controllers/superheroesController.mjs"

const router = express.Router()

router.get("/heroes",obtenerTodosLosSuperheroesController)
router.get("/heroes/mayores-30",obtenerSuperheroesMayoresDe30Controller)
router.get("/heroes/buscar/:atributo/:valor",buscarSuperheroesPorAtributoController)
router.get("/heroes/:id",obtenerSuperHeroePorIdController)
router.post("/heroes/agregar",agregarSuperheroeController)
router.put("/heroes/:superhero",actualizarSuperheroeController)
router.delete("/heroes/delete/id/:id",eliminarDevolverSuperHeroePorIdController)
router.delete("/heroes/delete/nombreSuperHeroe/:nombreSuperHeroe",eliminarDevolverSuperHeroePorNombreSuperHeroeController)

export default router