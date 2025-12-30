// src/modules/partidos/partidos.service.js
import * as PartidoRepository from './partidos.repository.js';
// Importamos el repositorio de Torneos para verificar la FK (opcional, pero buena práctica)
import * as TorneoRepository from '../torneos/torneos.repository.js'; 
import { PartidoCreateSchema, PartidoUpdateSchema, PartidoIdSchema } from './partidos.zod.js';
import { ErrorWithStatus } from '../../utils/errorTypes.js'; // Asumo que tienes esta utilidad

/**
 * Obtiene todos los partidos, con la opción de filtrar por torneo.
 */
export const getAllPartidos = async (torneoId) => {
  // Validación opcional del torneoId si se envía un filtro
  if (torneoId) {
    // Aquí podrías validar el formato UUID, pero el repositorio lo maneja
  }
  return await PartidoRepository.findAll(torneoId);
};

/**
 * Obtiene un partido por su ID.
 */
export const getPartidoById = async (id) => {
  PartidoIdSchema.parse(id); // Validar el formato del ID
  return await PartidoRepository.findById(id);
};

/**
 * Crea un nuevo partido, con validaciones.
 */
export const createNewPartido = async (data) => {
  // 1. Validación de Esquema con Zod
  const validatedData = PartidoCreateSchema.parse(data); 

  // 2. Lógica de Negocio: Verificar que el Torneo exista
  // NOTA: Esto requiere que tengas un findById en torneos.repository.js
  const torneoExiste = await TorneoRepository.findById(validatedData.torneo_id);
  if (!torneoExiste) {
    throw new ErrorWithStatus('El torneo especificado (torneo_id) no existe.', 404);
  }
  
  // 3. Persistencia en la DB
  return await PartidoRepository.create(validatedData);
};

/**
 * Actualiza un partido existente.
 */
export const updateExistingPartido = async (id, data) => {
  // 1. Validar el ID y los datos
  PartidoIdSchema.parse(id);
  const validatedData = PartidoUpdateSchema.parse(data);
  
  // 2. Lógica de Negocio: Verificar si el torneo_id se está actualizando
  if (validatedData.torneo_id) {
    const torneoExiste = await TorneoRepository.findById(validatedData.torneo_id);
    if (!torneoExiste) {
      throw new ErrorWithStatus('El nuevo torneo especificado (torneo_id) no existe.', 404);
    }
  }

  // 3. Persistencia en la DB
  const partidoActualizado = await PartidoRepository.update(id, validatedData);
  if (!partidoActualizado) {
    throw new ErrorWithStatus('Partido no encontrado para actualizar.', 404);
  }

  return partidoActualizado;
};

/**
 * Elimina un partido.
 */
export const deletePartido = async (id) => {
  PartidoIdSchema.parse(id);
  const partidoEliminado = await PartidoRepository.remove(id);

  if (!partidoEliminado) {
    throw new ErrorWithStatus('Partido no encontrado para eliminar.', 404);
  }
  
  return partidoEliminado;
};