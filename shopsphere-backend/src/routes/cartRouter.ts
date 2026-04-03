import express from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
  updateQuantity
} from "../controllers/cartController";

const router = express.Router();

router.get("/:userId", getCart);
router.post("/", addToCart);
router.delete("/:id", removeFromCart);
router.put("/:id", updateQuantity);

export default router;