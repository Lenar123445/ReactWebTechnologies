import { Router } from "express";
import upload from "../middleware/upload.js";
import { getAllOffers, createOffer, getFullOffer, toggleFavorite } from "../controllers/offerController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const offerRouter = new Router();

offerRouter.get('/offers', getAllOffers);

offerRouter.get('/offers/:id', getFullOffer);

offerRouter.post('/offers', upload.fields([
    {name: 'previewImage', maxCount: 1},
    {name: 'photos', maxCount: 6}
]), createOffer);
offerRouter.post('/offers/:offerId/favorite/:status', authenticateToken, toggleFavorite);
export default offerRouter;