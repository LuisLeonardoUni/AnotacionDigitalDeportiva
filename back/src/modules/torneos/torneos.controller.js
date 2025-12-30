import TorneoService from './torneos.service.js';
import { z } from 'zod';

// Función auxiliar para manejar errores comunes
const handleError = (res, error) => {
    if (error instanceof z.ZodError) {
        // Errores de validación de Zod
        return res.status(400).json({ 
            message: 'Error de validación de datos.', 
            errors: error.issues.map(issue => ({ path: issue.path.join('.'), message: issue.message }))
        });
    }
    
    if (error.message.includes('UUID requerido') || error.message.includes('ID inválido')) {
        return res.status(400).json({ message: error.message });
    }

    // Errores internos del servidor o DB
    console.error('Error del servidor:', error);
    res.status(500).json({ message: 'Error interno del servidor.' });
};

// ----------------------------------------------------------------------
// 🛑 GET /api/torneos: Obtener todos con relaciones
// ----------------------------------------------------------------------
export const getTorneos = async (req, res) => {
    try {
        const torneos = await TorneoService.getAllTorneos(); 
        res.status(200).json(torneos);
    } catch (error) {
        handleError(res, error);
    }
};

// ----------------------------------------------------------------------
// GET /api/torneos/:id: Obtener por ID
// ----------------------------------------------------------------------
export const getTorneoById = async (req, res) => {
    try {
        const { id } = req.params;
        const torneo = await TorneoService.getTorneoById(id); 

        if (!torneo) {
            return res.status(404).json({ message: 'Torneo no encontrado.' });
        }

        res.status(200).json(torneo);
    } catch (error) {
        handleError(res, error);
    }
};

// ----------------------------------------------------------------------
// 🔑 POST /api/torneos: Crear (INYECCIÓN Y PARSE DEL USER_ID)
// ----------------------------------------------------------------------
export const createTorneo = async (req, res) => {
    try {
        // 🔑 CAMBIO CRÍTICO 1: Obtener el ID del usuario del middleware (req.user)
        // 🔑 CAMBIO CRÍTICO 2: Convertir el ID a un NÚMERO entero (int) con parseInt().
        const user_id = parseInt(req.user.id, 10);
        
        // 🔑 CAMBIO CRÍTICO 3: Combinar los datos del torneo con el user_id.
        const torneoData = {
            ...req.body,
            user_id: user_id 
        };

        const nuevoTorneo = await TorneoService.createNewTorneo(torneoData);
        
        res.status(201).json({
            message: 'Torneo creado con éxito ✅ y asociado a tu cuenta.',
            data: nuevoTorneo 
        });
    } catch (error) {
        handleError(res, error);
    }
};

// ----------------------------------------------------------------------
// ✅ PUT /api/torneos/:id: Actualizar
// ----------------------------------------------------------------------
export const updateTorneo = async (req, res) => {
    try {
        const { id } = req.params;
        const torneoActualizado = await TorneoService.updateExistingTorneo(id, req.body);

        if (!torneoActualizado) {
            return res.status(404).json({ message: 'Torneo no encontrado para actualizar.' });
        }

        res.status(200).json({
            message: 'Torneo actualizado con éxito ✅',
            data: torneoActualizado 
        });
    } catch (error) {
        handleError(res, error);
    }
};

// ----------------------------------------------------------------------
// DELETE /api/torneos/:id: Eliminar
// ----------------------------------------------------------------------
export const deleteTorneo = async (req, res) => {
    try {
        const { id } = req.params;
        const torneoEliminado = await TorneoService.deleteTorneo(id);

        if (!torneoEliminado) {
            return res.status(404).json({ message: 'Torneo no encontrado para eliminar.' });
        }

        res.status(200).json({ 
            message: 'Torneo eliminado con éxito ✅',
            data: torneoEliminado 
        });
    } catch (error) {
        handleError(res, error);
    }
};