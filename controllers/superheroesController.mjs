import {obtenerSuperHeroePorId,
  obtenerTodosLosSuperheroes,
  buscarSuperheroesPorAtributo,
  obtenerSuperheroesMayoresDe30,
  agregarSuperheroe,
  actualizarSuperheroe,
  eliminarDevolverSuperHeroePorId,
  eliminarDevolverSuperHeroePorNombreSuperHeroe}
  from "../services/superheroesService.mjs"
import {renderizarSuperheroe,
  renderizarListaSuperheroes}
  from "../views/responseView.mjs"

export async function obtenerSuperHeroePorIdController(req,res){
  try{
    const {id} = req.params
    const superheroe = await obtenerSuperHeroePorId(id)
    if(!superheroe){
      return res.status(404).send({ mensaje: "Superheroe no encontrado"})
    }
    const superheroFormateado = renderizarSuperheroe(superheroe)
    res.status(200).json(superheroFormateado)
  }
  catch(error){
    res.status(500).send({ mensaje: "Error al obtener el superheroe ",error: error.message})
  }
}

export async function obtenerTodosLosSuperheroesController(req,res){
  try{
    const superheroes = await obtenerTodosLosSuperheroes()
    const superheroesFormateados = renderizarListaSuperheroes(superheroes)
    res.status(200).json(superheroesFormateados)
  }
  catch(error){
    res.status(500).send({ mensaje: "Error al obtener los superheroes ",error: error.message})
  }
}

export async function buscarSuperheroesPorAtributoController(req,res){
  try{
    const {atributo,valor} = req.params
    const superheroes = await buscarSuperheroesPorAtributo(atributo,valor)
    if(superheroes.length===0){
      return res.status(404).send({ mensaje: "No se encontraron superheroes con ese atributo"})
    }
    const superheroesFormateados = renderizarListaSuperheroes(superheroes)
    res.status(200).json(superheroesFormateados)
  }
  catch(error){
    res.status(500).send({ mensaje: "Error al buscar los superheroes ",error: error.message})
  }
}

export async function obtenerSuperheroesMayoresDe30Controller(req,res){
  try{
    const superheroes = await obtenerSuperheroesMayoresDe30()
    if(superheroes.length===0){
      return res.status(404).send({ mensaje: "No se encontraron superheroes mayores de 30 años"})
    }
    const superheroesFormateados = renderizarListaSuperheroes(superheroes)
    res.status(200).json(superheroesFormateados)
  }
  catch(error){
    res.status(500).send({ mensaje: "Error al obtener superheroes mayores de 30 años", error: error.message})
  }
}

export async function agregarSuperheroeController(req,res){
  try{
    const superHero = await agregarSuperheroe(req.body)
    const superheroFormateado = renderizarSuperheroe(superHero)
    res.status(201).json({ message: 'superheroe agregado exitosamente',superHero: superheroFormateado})
  }
  catch(error){
    res.status(400).json({ message: "No se pudo agregar superheroe", error: error.message})
  }
}

export async function actualizarSuperheroeController(req,res){
  try{
    const HeroeActualizado = await actualizarSuperheroe(req.params.superhero, req.body)
    const superheroFormateado = renderizarSuperheroe(HeroeActualizado)
    res.status(200).json({ message: 'superheroe actualizado exitosamente',superHero: superheroFormateado})
  }
  catch(error){
    res.status(400).json({ message: "No se pudo actualizar el superheroe", error: error.message})
  }
}

export async function eliminarDevolverSuperHeroePorIdController(req,res){
  try{
    const id = req.params.id
    const heroe = await eliminarDevolverSuperHeroePorId(id)
    const superheroFormateado = renderizarSuperheroe(heroe)
    res.status(200).json({ message: "El superheroe se elimino correctamente por su ID",superHero: superheroFormateado})
  }
  catch(error){
    res.status(400).json({ message: "No se pudo eliminar el superheroe", error: error.message})
  }
}

export async function eliminarDevolverSuperHeroePorNombreSuperHeroeController(req,res){
  try{
    const nombreSuperHeroe = req.params.nombreSuperHeroe
    const heroe = await eliminarDevolverSuperHeroePorNombreSuperHeroe(nombreSuperHeroe)
    const superheroFormateado = renderizarSuperheroe(heroe)
    res.status(200).json({ message: "El superheroe se elimino correctamente por su nombre de superheroe",superHero: superheroFormateado})
  }
  catch(error){
    res.status(400).json({ message: "No se pudo eliminar el superheroe", error: error.message})
  }
}