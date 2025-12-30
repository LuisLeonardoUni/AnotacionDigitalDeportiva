import { ErrorWithStatus } from '../../utils/errorTypes.js';
import jwt from 'jsonwebtoken';
import usersRepository from '../users/users.repository.js';

export const authenticateUser = async (req, res, next) => {
    const accessToken = req.cookies.access_token;

    if (!accessToken) {
        return res.status(401).json({ message: 'No estás autorizado. Token de acceso faltante.' });
    }

    try {
        // 🔑 CAMBIO CRÍTICO: Usar ACCESS_TOKEN_SECRET para verificar
        const decodedToken = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
        
        const user = await usersRepository.findByEmail({ email: decodedToken.email });
        
        if (!user) {
            return res.status(401).json({ message: 'Usuario no encontrado o sesión inválida.' });
        }

        // 🔑 CLAVE: Adjuntar el objeto completo del usuario
        req.user = user;
        
        next();

    } catch (error) {
        console.error("Error de autenticación:", error.message);
        return res.status(401).json({ message: 'Token de acceso inválido o expirado.' });
    }
};