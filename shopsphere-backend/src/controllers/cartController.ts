import { Request, Response } from "express";
import * as cartService from "../services/cartService";

export const getCart = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.params.userId);
    const cart = await cartService.getCart(userId);
    res.status(200).json(cart);
  } catch {
    res.status(500).json({ message: "Error fetching cart" });
  }
};

export const addToCart = async (req: Request, res: Response) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "Empty request body"
      });
    }


    const item = await cartService.addToCart(req.body);

    res.status(201).json(item);

  } catch (error) {

    res.status(500).json({
      message: "Error adding to cart"
    });
  }
};

export const removeFromCart = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await cartService.removeFromCart(id);
    res.status(200).json({ message: "Removed" });
  } catch {
    res.status(500).json({ message: "Error removing" });
  }
};

export const updateQuantity = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { quantity } = req.body;

    await cartService.updateQuantity(id, quantity);

    res.status(200).json({ message: "Updated" });
  } catch {
    res.status(500).json({ message: "Error updating quantity" });
  }
};