import { Request, Response } from "express";
import * as orderService from "../services/orderService";

export const placeOrder = async (req: Request, res: Response) => {
  try {
    const order = await orderService.placeOrder(req.body);
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Error placing order" });
  }
};


export const getOrders = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.params.userId);

    const orders = await orderService.getOrders(userId);

    res.status(200).json(orders);
  } catch (error) {

    res.status(500).json({
      message: "Error fetching orders"
    });
  }
};