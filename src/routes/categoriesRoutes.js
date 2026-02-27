import express from "express";
import {
  getCategories,
  getCategoryById,
  insertCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoriesController.js";

const router = express.Router();

router.get("/categories", getCategories);
router.get("/categories/:id", getCategoryById);
router.post("/categorie", insertCategory);
router.put("/categorie/:id", updateCategory);
router.delete("/categories/:id", deleteCategory);

export default router;
