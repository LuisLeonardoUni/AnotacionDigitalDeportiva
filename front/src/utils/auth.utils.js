// src/utils/auth.utils.js

const COOKIE_NAME = 'access_token'; // ✅ Nombre de la cookie confirmado

export const API_BASE_URL = 'http://localhost:3000/api'; 

/**
 * Función para leer una cookie por su nombre (necesaria porque está en Cookies)
 * @returns {string | null} El valor del token o null.
 */
export function getAuthToken() {
    const name = COOKIE_NAME + "=";
    // Decodifica para manejar caracteres especiales
    const decodedCookie = decodeURIComponent(document.cookie); 
    const ca = decodedCookie.split(';'); // Separa las cookies
    
    for(let i = 0; i <ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        // Si encuentra la cookie "access_token="
        if (c.indexOf(name) == 0) {
            // Retorna solo el valor del token
            return c.substring(name.length, c.length); 
        }
    }
    return null;
}