import { Router } from 'express';
import { createContact } from '../plays/plays.repository';

const router = Router();

router.post('/contacts', async (req, res) => {
    try {
        const data = req.body; // Aquí recibes los datos enviados desde el frontend
        const result = await createContact(data); // Llama a la función del repositorio para guardar en Supabase
        res.status(201).json({ message: 'Contacto guardado con éxito', result });
    } catch (error) {
        res.status(500).json({ message: 'Error al guardar el contacto', error: error.message });
    }
});

export default router;