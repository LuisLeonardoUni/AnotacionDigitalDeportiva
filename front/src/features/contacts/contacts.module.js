import { atom } from "nanostores";
import { createNotification } from "../notifications/notificiation.js";
import { BACK_ENDPOINT } from "../../config/endpoints.js";
import ky from "ky";

const BASE_URL = `${BACK_ENDPOINT}/api/plays`; // Ruta base para las jugadas

// Definimos un atomo para las estadísticas, si quieres manejarlas globalmente
// export const stats = atom({}); 

/**
 * Agrega una nueva jugada
 * @param {object} playToCreate La jugada a crear
 * @param {string} playToCreate.playerName El nombre del jugador
 * @param {string} playToCreate.playType El tipo de jugada (hit, hr, etc.)
 * @param {string} playToCreate.hittype El tipo de batazo (rolin, linea, fly) <--- ¡Nuevo campo!
 * @param {number} playToCreate.inning El numero de inning
 */
const addPlay = async (playToCreate) => {
  try {
    const playCreated = await ky.post(BASE_URL, {
      json: playToCreate,
      credentials: 'include'
    }).json();

    createNotification({
      title: '¡Jugada guardada!',
      description: `Se registró una jugada de ${playToCreate.playerName}. El batazo fue: ${playToCreate.hittype}`, // <-- Mensaje mejorado
      type: 'success'
    });
    
    // Si quieres actualizar las estadísticas después de una jugada, puedes llamar a la función aquí
    // await getPlayersStats();

  } catch (error) {
    console.log(error);
    const errorData = await error.response.json();
    createNotification({
      title: '¡Ups! Hubo un error',
      description: errorData.error,
      type: 'error'
    });
  }
};

/**
 * Obtiene las estadísticas de los jugadores desde el servidor
 */
const getPlayersStats = async () => {
  const url = `${BACK_ENDPOINT}/api/stats/players`;
  try {
    const playersStats = await ky.get(url, { credentials: 'include' }).json();
    // Aquí puedes actualizar un store con las estadísticas si lo necesitas
    // stats.set(playersStats);
    
    createNotification({title: 'Estadísticas cargadas', type: 'success'});
    return playersStats;
    
  } catch (error) {
    console.log(error);
    const errorData = await error.response.json();
    createNotification({
      title: '¡Ups! Hubo un error',
      description: errorData.error,
      type: 'error'
    });
    return null;
  }
};

export default {
  addPlay,
  getPlayersStats
};