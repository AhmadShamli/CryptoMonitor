import express from 'express';
import { getCryptos, addCrypto } from '../controllers/cryptoController';
import { getAddresses, addAddress } from '../controllers/addressController';
import { getPrices, refreshPrices } from '../controllers/priceController';
import { getSettings, updatePriceSettings, setApiKey } from '../controllers/settingsController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();

// Protect all routes
router.use(authenticateToken);

router.get('/cryptos', getCryptos);
router.post('/cryptos', addCrypto);

router.get('/addresses', getAddresses);
router.post('/addresses', addAddress);

router.get('/prices', getPrices);
router.post('/prices/refresh', refreshPrices);

router.get('/settings', getSettings);
router.post('/settings/price', updatePriceSettings);
router.post('/settings/p/apikey', setApiKey);

export default router;
