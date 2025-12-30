// src/utils/eliminar.js

/**
 * Maneja la solicitud DELETE para eliminar un recurso.
 * @param {string} urlBase - La URL base del recurso (ej: 'http://localhost:3000/api/torneos')
 * @param {string} id - El ID del recurso a eliminar.
 * @param {string} nombre - El nombre del recurso (para el mensaje de confirmación).
 */
export const handleDelete = async (urlBase, id, nombre) => {
    if (!confirm(`¿Estás seguro de ELIMINAR "${nombre}" (ID: ${id})?\nEsta acción es IRREVERSIBLE.`)) {
        return;
    }

    try {
        const response = await fetch(`${urlBase}/${id}`, {
            method: 'DELETE',
            credentials: 'include',
        });

        if (response.ok) {
            alert(`✅ "${nombre}" eliminado con éxito.`);
            // Recargar la página para actualizar la lista de recursos
            window.location.reload(); 
        } else {
            const result = await response.json();
            const errorMsg = result.error || response.statusText;
            alert(`❌ Error al eliminar: ${errorMsg}`);
        }
    } catch (error) {
        console.error('Error de conexión al eliminar:', error);
        alert('❌ Error de conexión con el servidor (Verifique que el backend esté corriendo).');
    }
};

/**
 * Configura los event listeners para todos los botones de eliminación.
 * @param {string} selector - El selector CSS del botón (ej: '.eliminar-torneo-btn')
 * @param {string} urlBase - La URL base del recurso.
 */
export const setupDeleteListeners = (selector, urlBase) => {
    document.querySelectorAll(selector).forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const nombre = e.target.dataset.nombre;
            handleDelete(urlBase, id, nombre);
        });
    });
};