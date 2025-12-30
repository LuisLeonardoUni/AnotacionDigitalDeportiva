// src/modules/equipos/Equipos.zod.js
import { z } from 'zod';

/**
 * Esquema base para la creación de un nuevo equipo.
 * Requiere el ID del torneo para la clave foránea.
 */
export const EquipoCreateSchema = z.object({
  nombre: z
    .string({
      required_error: 'El nombre del equipo es obligatorio.',
    })
    .trim()
    .min(3, 'El nombre debe tener al menos 3 caracteres.')
    .max(100, 'El nombre no puede exceder los 100 caracteres.'),
  
  torneo_id: z
    .string({
      required_error: 'El ID del torneo es obligatorio.',
    })
    .uuid('El ID del torneo debe ser un UUID válido.'),
});

/**
 * Esquema para la actualización de un equipo.
 * Permite actualizar solo un subconjunto de campos.
 */
export const EquipoUpdateSchema = EquipoCreateSchema.partial();

/**
 * Esquema para validar el UUID del equipo.
 */
export const EquipoIdSchema = z.string().uuid('El ID del equipo debe ser un UUID válido.');