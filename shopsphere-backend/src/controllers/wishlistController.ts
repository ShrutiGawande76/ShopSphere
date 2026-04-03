import { Request, Response } from "express";
import * as wishlistService from "../services/wishlistService";

export const getWishlist = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.params.userId);

    const wishlist = await wishlistService.getWishlist(userId);

    res.status(200).json(wishlist);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching wishlist"
    });
  }
};

export const addToWishlist = async (req: Request, res: Response) => {
  try {
    const { userId, productId, title, description, image } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    const item = await wishlistService.addToWishlist(req.body);

    res.status(201).json({
      message: "Product added to wishlist",
      item
    });
  } catch (error: any) {
     
     if (error.status === 409) {
      return res.status(409).json({
        message: "Already in wishlist"
      });
    }

    res.status(500).json({
      message: "Error adding to wishlist"
    });
  }
};

export const removeFromWishlist = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    await wishlistService.removeFromWishlist(id);

    res.status(200).json({
      message: "Item removed from wishlist"
    });
  } catch (error) {
    res.status(500).json({
      message: "Error removing item"
    });
  }
};


export const checkWishlist = async (req: Request, res: Response) => {
  try {

    const userId = Number(req.query.userId);
    const productId = Number(req.query.productId);

    const exists = await wishlistService.checkWishlist(userId, productId);

    res.status(200).json({ exists });
  } catch {
    res.status(500).json({ message: "Error checking wishlist" });
  }
};