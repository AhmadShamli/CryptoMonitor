"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cryptoController_1 = require("../controllers/cryptoController");
const addressController_1 = require("../controllers/addressController");
const priceController_1 = require("../controllers/priceController");
const settingsController_1 = require("../controllers/settingsController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
// Protect all routes
router.use(authMiddleware_1.authenticateToken);
router.get('/cryptos', cryptoController_1.getCryptos);
router.post('/cryptos', cryptoController_1.addCrypto);
router.get('/addresses', addressController_1.getAddresses);
router.post('/addresses', addressController_1.addAddress);
router.get('/prices', priceController_1.getPrices);
router.post('/prices/refresh', priceController_1.refreshPrices);
router.get('/settings', settingsController_1.getSettings);
router.post('/settings/price', settingsController_1.updatePriceSettings);
router.post('/settings/p/apikey', settingsController_1.setApiKey);
exports.default = router;
