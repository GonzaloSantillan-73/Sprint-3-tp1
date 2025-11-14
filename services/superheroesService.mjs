import superHeroRepository from "../repositories/SuperHeroRepository.mjs"

export async function obtenerSuperHeroePorId(id) {
  return await superHeroRepository.obtenerPorId(id)
}

export async function obtenerTodosLosSuperheroes() {
  return await superHeroRepository.obtenerTodos()
}

export async function buscarSuperheroesPorAtributo(atributo, valor) {
  return await superHeroRepository.buscarPorAtributo(atributo, valor)
}

export async function obtenerSuperheroesMayoresDe30() {
  const heroes = await superHeroRepository.obtenerTodos()
  const filtrados = heroes.filter(hero =>
    hero.edad > 30 &&
    hero.planetaOrigen === "Tierra" &&
    hero.poderes.length >= 2
  );
  return filtrados;
}

export async function agregarSuperheroe(superheroe) {
  if (await superHeroRepository.existePorNombreSuperHero(superheroe)) {
    throw new Error("El superhéroe ya existe en la base de datos")
  }
  return await superHeroRepository.agregarBaseDeDatos(superheroe)
}

export async function actualizarSuperheroe(nombreSuperheroe,datosActualizados){
  if (!await superHeroRepository.buscarPorNombreSuperHero(nombreSuperheroe)){
    throw new Error("El superheroe no se encontro en la base de datos")
  }
  await superHeroRepository.actualizarDatos(nombreSuperheroe,datosActualizados)
  return await superHeroRepository.buscarPorNombreSuperHero(nombreSuperheroe)
}

export async function eliminarDevolverSuperHeroePorId(id){
  const heroe = await obtenerSuperHeroePorId(id)
  if (!heroe) {
    throw new Error("Superhéroe no encontrado");
  }
  await superHeroRepository.eliminar("_id",id)
  return heroe
}

export async function eliminarDevolverSuperHeroePorNombreSuperHeroe(nombreSuperHeroe){
  const heroe = await superHeroRepository.buscarPorNombreSuperHero(nombreSuperHeroe)
  if(!heroe){
    throw new Error("El superheroe "+nombreSuperHeroe+" no fue encontrado")
  }
  await superHeroRepository.eliminar("nombreSuperHeroe",nombreSuperHeroe)
  return heroe
}