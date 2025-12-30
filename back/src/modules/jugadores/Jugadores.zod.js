// src/modules/jugadores/jugadores.zod.js

import { z } from 'zod';

const CATEGORIAS = ['bola lenta', 'modificado', 'fueteado'];

// Esquema base para la creación de un nuevo jugador
// 🛑 Renombrado para consistencia (createJugadorSchema)
export const createJugadorSchema = z.object({
  equipo_id: z // Clave foránea (UUID del equipo)
    .string({
      required_error: 'El ID del equipo es obligatorio.',
    })
    .uuid('El ID del equipo debe ser un UUID válido.'),
  
  nombre_apellido: z
    .string({
      required_error: 'El nombre y apellido son obligatorios.',
    })  
    .trim()
    .min(5, 'El nombre y apellido deben tener al menos 5 caracteres.')
    .max(100, 'El nombre no puede exceder los 100 caracteres.'),
  
  cedula: z
    .string({
      required_error: 'La cédula es obligatoria.',
    })
    .trim()
    .min(5, 'La cédula debe ser de al menos 5 dígitos.'),
  
  fecha_nacimiento: z
    .string({ 
      required_error: 'La fecha de nacimiento es obligatoria.',
    })
    // Usa z.date() si el controlador convierte la string a Date. Si no, tu refine está bien.
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Formato de fecha de nacimiento inválido (debe ser YYYY-MM-DD)."
    }),
  
  categoria: z
    .enum(CATEGORIAS, {
      required_error: 'La categoría es obligatoria.',
      invalid_type_error: `La categoría debe ser una de estas: ${CATEGORIAS.join(', ')}`,
    }),
}).strict({ message: "Contiene campos desconocidos." }); // Añadimos strict para seguridad

// Esquema para la actualización (todos los campos son opcionales, omitiendo equipo_id)
// 🛑 Renombrado para consistencia (updateJugadorSchema)
export const updateJugadorSchema = createJugadorSchema
    .partial()
    .omit({ equipo_id: true })
    .strict({ message: "Contiene campos desconocidos." });

// Esquema para la validación del ID del jugador en los parámetros de ruta
// 🛑 Renombrado para consistencia (idJugadorSchema)
export const idJugadorSchema = z.object({
    id: z.string().uuid('El ID del jugador debe ser un UUID válido.'),
}).strict(); // Lo envolvemos en un objeto para validar el 'req.params' completo