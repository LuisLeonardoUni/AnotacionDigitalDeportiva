// src/modules/equipos/Equipos.service.js
import * as EquiposRepository from './Equipos.repository.js';
import { EquipoCreateSchema, EquipoUpdateSchema, EquipoIdSchema } from './Equipos.zod.js';
import * as TorneosRepository from '../torneos/torneos.repository.js'; // Asume que TorneosRepository es accesible
import { ErrorWithStatus } from '../../utils/errorTypes.js'; // Asume que tienes un manejador de errores

/**
 * Crea un nuevo equipo, validando la data y la existencia del Torneo.
 */
export const createNewEquipo = async (data) => {
  // 1. Validación de Esquema con Zod
  const validatedData = EquipoCreateSchema.parse(data); 

  // 2. Lógica de Negocio: Verificar que el Torneo exista (FK check)
  const torneoExiste = await TorneosRepository.findById(validatedData.torneo_id);
  if (!torneoExiste) {
    throw new ErrorWithStatus('El ID de Torneo especificado no existe.', 404);
  }
  
  // 3. Persistencia en la DB
  return await EquiposRepository.create(validatedData);
};

/**
 * Actualiza un equipo existente, con validación.
 */
export const updateExistingEquipo = async (id, data) => {
  EquipoIdSchema.parse(id);
  const validatedData = EquipoUpdateSchema.parse(data);
  
  // Opcional: Si se actualiza el torneo_id, se debe verificar su existencia.
  if (validatedData.torneo_id) {
    const torneoExiste = await TorneosRepository.findById(validatedData.torneo_id);
    if (!torneoExiste) {
      throw new ErrorWithStatus('El nuevo ID de Torneo especificado no existe.', 404);
    }
  }

  const equipoActualizado = await EquiposRepository.update(id, validatedData);
  if (!equipoActualizado) {
    throw new ErrorWithStatus('Equipo no encontrado para actualizar.', 404);
  }

  return equipoActualizado;
};

// ... Funciones para getEquipos (findAll) y deleteEquipo
export const getAllEquipos = async () => await EquiposRepository.findAll();

export const getEquipoById = async (id) => {
    EquipoIdSchema.parse(id);
    return await EquiposRepository.findById(id);
};

export const deleteEquipo = async (id) => {
    EquipoIdSchema.parse(id);
    const result = await EquiposRepository.remove(id);
    if (!result) {
        throw new ErrorWithStatus('Equipo no encontrado para eliminar.', 404);
    }
    return result;
};