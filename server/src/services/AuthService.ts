import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const SALT_ROUNDS = 10;
const SECRET_KEY = process.env.JWT_SECRET || 'fallback_secret';

export class AuthService {
    static async register(username: string, password: string) {
        // Single user check - optionally prevent more than one user
        const count = await prisma.user.count();
        if (count > 0) {
            throw new Error('Only single user allowed');
        }

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        const user = await prisma.user.create({
            data: {
                username,
                password: hashedPassword,
            },
        });
        return this.generateToken(user.id, user.username);
    }

    static async login(username: string, password: string) {
        const user = await prisma.user.findUnique({ where: { username } });
        if (!user) {
            throw new Error('Invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }

        return this.generateToken(user.id, user.username);
    }

    static generateToken(userId: number, username: string) {
        return jwt.sign({ userId, username }, SECRET_KEY, { expiresIn: '7d' });
    }
}
