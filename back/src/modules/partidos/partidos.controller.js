// src/modules/partidos/partidos.controller.js
import * as PartidoService from './partidos.service.js';

// GET /api/partidos o GET /api/partidos?torneo_id=...
export const getPartidos = async (req, res, next) => {
  try {
    const { torneo_id } = req.query; // Captura el filtro
    const partidos = await PartidoService.getAllPartidos(torneo_id);
    res.status(200).json(partidos);
  } catch (error) {
    next(error); // Pasa el error al middleware de manejo de errores
  }
};

// GET /api/partidos/:id
export const getPartidoById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const partido = await PartidoService.getPartidoById(id);

    if (!partido) {
      return res.status(404).json({ message: 'Partido no encontrado.' });
    }

    res.status(200).json(partido);
  } catch (error) {
    next(error);
  }
};

// POST /api/partidos
export const createPartido = async (req, res, next) => {
  try {
    const nuevoPartido = await PartidoService.createNewPartido(req.body);
    res.status(201).json(nuevoPartido); // 201 Created
  } catch (error) {
    next(error);
  }
};

// PUT /api/partidos/:id
export const updatePartido = async (req, res, next) => {
  try {
    const { id } = req.params;
    const partidoActualizado = await PartidoService.updateExistingPartido(id, req.body);
    // La comprobación de 404 se hace en el Service usando ErrorWithStatus
    res.status(200).json(partidoActualizado);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/partidos/:id
export const deletePartido = async (req, res, next) => {
  try {
    const { id } = req.params;
    await PartidoService.deletePartido(id);
    // La comprobación de 404 se hace en el Service usando ErrorWithStatus
    res.status(204).send(); // 204 No Content
  } catch (error) {
    next(error);
  }
};