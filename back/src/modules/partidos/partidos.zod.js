// src/modules/partidos/partidos.zod.js
import { z } from 'zod';

/**
 * Esquema base para la creación de un nuevo partido.
 */
export const PartidoCreateSchema = z.object({
  torneo_id: z
    .string({
      required_error: 'El ID del torneo es obligatorio.',
    })
    .uuid('El ID del torneo debe ser un UUID válido.'),

  fecha: z
    .string({
      required_error: 'La fecha del partido es obligatoria.',
    })
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'El formato de fecha debe ser YYYY-MM-DD.'), // Solo la fecha
});

/**
 * Esquema para la actualización de un partido.
 * Hace que todos los campos sean opcionales.
 */
export const PartidoUpdateSchema = PartidoCreateSchema.partial();

/**
 * Esquema para validar el ID (UUID) de un partido.
 */
export const PartidoIdSchema = z.string().uuid('El ID debe ser un UUID válido.');