"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const AuthService_1 = require("../services/AuthService");
const router = express_1.default.Router();
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password)
            return res.status(400).json({ error: 'Missing fields' });
        const token = await AuthService_1.AuthService.register(username, password);
        res.json({ token, message: 'User registered successfully' });
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
});
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const token = await AuthService_1.AuthService.login(username, password);
        res.json({ token, message: 'Login successful' });
    }
    catch (error) {
        res.status(401).json({ error: error.message });
    }
});
exports.default = router;
