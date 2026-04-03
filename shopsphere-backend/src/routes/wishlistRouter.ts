import express from "express";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  checkWishlist
} from "../controllers/wishlistController";

const router = express.Router();

router.get("/check", checkWishlist);   
router.get("/:userId", getWishlist);   
router.post("/", addToWishlist);
router.delete("/:id", removeFromWishlist);

export default router;