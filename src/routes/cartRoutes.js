import express from "express";
import {
  getCart,
  addToCart,
  updateCart,
  deleteFromCart,
} from "../controllers/cartController.js";

const router = express.Router();

router.get("/cart/:userId", getCart);
router.post("/cart", addToCart);
router.put("/cart/:id", updateCart);
router.delete("/cart/:id", deleteFromCart);

export default router;
