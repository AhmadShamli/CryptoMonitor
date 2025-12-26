"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
const client_1 = require("@prisma/client");
const auth_1 = __importDefault(require("./routes/auth"));
const data_1 = __importDefault(require("./routes/data"));
const MonitorService_1 = require("./services/MonitorService");
dotenv_1.default.config();
const app = (0, express_1.default)();
const prisma = new client_1.PrismaClient();
const PORT = process.env.PORT || 3001;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// API Routes
app.use('/api/auth', auth_1.default);
app.use('/api', data_1.default);
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});
// Serve static files from the React app build
const clientPath = path_1.default.join(__dirname, '..', 'public');
app.use(express_1.default.static(clientPath));
// Fallback for SPA routing - serve index.html for any non-API routes
app.get('/{*splat}', (req, res) => {
    res.sendFile(path_1.default.join(clientPath, 'index.html'));
});
async function main() {
    await prisma.$connect();
    MonitorService_1.MonitorService.start(60000); // Check every minute
    app.listen(PORT, () => {
        console.log(`CryptoMonitor running on http://localhost:${PORT}`);
    });
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
