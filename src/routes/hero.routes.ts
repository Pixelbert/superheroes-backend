import { Router } from 'express';
// 1. Agregamos las nuevas funciones de favoritos a tu importación
import { getHeroes, createHero, updateHero, deleteHero, addFavorite, getMyFavorites, removeFavorite } from '../controllers/hero.controller';

// 2. Importamos los middlewares de Multer (imágenes) y Autenticación (seguridad)
import { upload } from '../middlewares/upload.middleware';
import { verifyToken } from '../middlewares/auth.middleware';

const router = Router();

// ==========================================
// RUTAS PÚBLICAS (Cualquiera puede verlas)
// ==========================================


router.get('/catalog', getHeroes); 

router.get('/', getHeroes);


// ==========================================
// RUTAS PROTEGIDAS (Requieren Token de inicio de sesión)
// ==========================================

// --- Rutas de Favoritos --- 
router.get('/favorites', verifyToken, getMyFavorites);
router.post('/favorites', verifyToken, addFavorite);
router.delete('/favorites/:id', verifyToken, removeFavorite);

// --- Rutas de Gestión de Héroes ---
// Agregamos verifyToken para seguridad y upload.single('image') para atrapar la foto
router.post('/', verifyToken, upload.single('image'), createHero);
router.put('/:id', verifyToken, upload.single('image'), updateHero);
router.delete('/:id', verifyToken, deleteHero);

export default router;