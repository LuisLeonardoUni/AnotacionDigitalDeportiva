/** * @typedef Link
 * @type {object}
 * @property {'link' | 'button' | 'text'} type El tipo de link (se agrega 'text' para el nombre de usuario)
 * @property {string} text Lo que va dentro del link
 * @property {string | null} path El href del link
 * @property {function | null} handler La funcion del boton
*/

import AuthModule from "../auth/auth.module.js";

const PRINCIPAL_PATH = '/torneos/principal'; 

/**
 * @param {string} pathname La url actual.
 * @returns {Link[]}
 */
export const getLinks = (pathname) => {
  /** @type {Link[]} */
  let links = [];

  // 1. OBTENER EL USUARIO AUTENTICADO
  const loggedUser = AuthModule.getLoggedUser();

  // 2. LÓGICA DE LA PÁGINA PRINCIPAL DE TORNEOS (SOLO CERRAR SESIÓN)
  if (pathname === PRINCIPAL_PATH) { 
    // Si el usuario está logueado, solo mostramos Cerrar Sesión
    if (loggedUser) {
        
        // ¡Se han quitado el mensaje de "Hola, Usuario" y el enlace a "Home"!
        
        links.push({
            type: 'button', 
            text: 'Cerrar Sesion', 
            handler: async () => {
                await AuthModule.logoutUser();
                location.replace('/login'); // Redirigir a Login
            }
        });
    }
  }

  // 3. LÓGICA DE AUTENTICACIÓN Y PÁGINA RAÍZ
  if (pathname === '/login') {
    links.push({type: 'link', text: 'Home', path: '/'});
    links.push({type: 'link', text: 'Registro', path: '/signup'});
  }

  if (pathname === '/signup') {
    links.push({type: 'link', text: 'Home', path: '/'});
    links.push({type: 'link', text: 'Login', path: '/login'});
  }

  if (pathname === '/') {
    // ESTOS ENLACES SE MANTIENEN para la página raíz, según tu solicitud.
    links.push({type: 'link', text: 'Home', path: '/'}); 
    links.push({type: 'link', text: 'Login', path: '/login'});
    links.push({type: 'link', text: 'Registro', path: '/signup'});
  }

  return links;
}