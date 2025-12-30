// [ARCHIVO]: torneos.zod.js
import { z } from 'zod';

export const TorneoCreateSchema = z.object({
  nombre: z
    .string({
      required_error: 'El nombre del torneo es obligatorio.',
    })
    .trim()
    .min(3, 'El nombre debe tener al menos 3 caracteres.')
    .max(100, 'El nombre no puede exceder los 100 caracteres.'),
  
  fecha_inicio: z
    .string({
      required_error: 'La fecha de inicio es obligatoria.',
    })
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'El formato de fecha debe ser YYYY-MM-DD.'),
    
  // 🔑 CAMBIO CRÍTICO: Agregar el user_id como número entero (int4)
  user_id: z.number({
    required_error: 'El ID del usuario es obligatorio.',
    invalid_type_error: 'El ID del usuario debe ser un número entero.',
  })
  .int('El ID del usuario debe ser un número entero.')
  .positive('El ID del usuario debe ser positivo.'),

});

export const TorneoUpdateSchema = TorneoCreateSchema.partial();
export const TorneoIdSchema = z.string().uuid('El ID debe ser un UUID válido.');