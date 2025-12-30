import express from 'express';
import { loginUserRouteSchema } from './auth.routes.schemas.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import usersRepository from '../users/users.repository.js';
import { ErrorWithStatus } from '../../utils/errorTypes.js';
import { authenticateUser } from './auth.middlewares.js';
const authRouter = express.Router();

authRouter.post('/login', async (req, res) => {
    try {
        const body = loginUserRouteSchema.body.parse(req.body);
        const user = await usersRepository.findByEmail({ email: body.email });

        if (!user) {
            throw new ErrorWithStatus(400, 'Usuario o contraseña inválidos');
        }
        
        const isPasswordValid = await bcrypt.compare(body.password, user.passwordhash);
        if (!isPasswordValid) {
            throw new ErrorWithStatus(400, 'Usuario o contraseña inválidos');
        }
        
        if (!user.verify_email) {
            throw new ErrorWithStatus(400, 'Usuario o contraseña inválidos');
        }

        // 🔑 CAMBIO CRÍTICO 1: Usar ACCESS_TOKEN_SECRET para firmar
        // 🔑 CAMBIO CRÍTICO 2: Access Token de corta duración (15 minutos)
        const accessToken = jwt.sign(
            { id: user.id, email: user.email },
            process.env.ACCESS_TOKEN_SECRET, // ¡CORREGIDO!
            { expiresIn: '15m' }, 
        );

        // 🔑 AJUSTE DE COOKIE: Expiración de 15 minutos y SameSite: 'Lax' para desarrollo
        res.cookie('access_token', accessToken, {
            expires: new Date(Date.now() + 1000 * 60 * 15), // 15 minutos
            secure: process.env.NODE_ENV === 'production',
            httpOnly: true,
            sameSite: 'Lax', // Opcionalmente, prueba comentarla si tienes problemas de CORS en dev.
        });

        res.status(200).json({ id: user.id, email: user.email });
    } catch (error) {
        if (error instanceof ErrorWithStatus) {
            return res.status(error.status).json({ message: error.message });
        }
        console.error('Error en el login:', error);
        return res.status(500).json({ message: 'Error interno del servidor.' });
    }
});

authRouter.get('/user', authenticateUser, async (req, res) => {
    const { user } = req;

    const loggedUser = {
        id: user.id,
        email: user.email,
    };

    return res.status(200).json(loggedUser);
});

authRouter.get('/logout', async (req, res) => {
    const accessToken = req.cookies.access_token;
    if (!accessToken) return res.sendStatus(200);
    // Limpia la cookie para asegurar el logout
    res.clearCookie('access_token', {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'Lax',
    }); 
    return res.sendStatus(200);
});

export default authRouter;