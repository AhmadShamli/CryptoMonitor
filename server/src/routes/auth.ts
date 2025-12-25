import express from 'express';
import { AuthService } from '../services/AuthService';

const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ error: 'Missing fields' });

        const token = await AuthService.register(username, password);
        res.json({ token, message: 'User registered successfully' });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const token = await AuthService.login(username, password);
        res.json({ token, message: 'Login successful' });
    } catch (error: any) {
        res.status(401).json({ error: error.message });
    }
});

export default router;
