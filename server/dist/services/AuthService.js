"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const SALT_ROUNDS = 10;
const SECRET_KEY = process.env.JWT_SECRET || 'fallback_secret';
class AuthService {
    static async register(username, password) {
        // Single user check - optionally prevent more than one user
        const count = await prisma.user.count();
        if (count > 0) {
            throw new Error('Only single user allowed');
        }
        const hashedPassword = await bcryptjs_1.default.hash(password, SALT_ROUNDS);
        const user = await prisma.user.create({
            data: {
                username,
                password: hashedPassword,
            },
        });
        return this.generateToken(user.id, user.username);
    }
    static async login(username, password) {
        const user = await prisma.user.findUnique({ where: { username } });
        if (!user) {
            throw new Error('Invalid credentials');
        }
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }
        return this.generateToken(user.id, user.username);
    }
    static generateToken(userId, username) {
        return jsonwebtoken_1.default.sign({ userId, username }, SECRET_KEY, { expiresIn: '7d' });
    }
}
exports.AuthService = AuthService;
