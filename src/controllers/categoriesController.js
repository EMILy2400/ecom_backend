import prisma from "../config/prisma.js";

// -------------------------
// Récupérer toutes les catégories
// -------------------------
export const getCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: { products: true }, // Inclut les produits associés
    });
    res.status(200).json(categories);
  } catch (err) {
    console.error("Error fetching categories: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// -------------------------
// Récupérer une catégorie par ID
// -------------------------
export const getCategoryById = async (req, res) => {
  const { id } = req.params;

  try {
    const category = await prisma.category.findUnique({
      where: { id: parseInt(id) },
      include: { products: true },
    });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json(category);
  } catch (err) {
    console.error("Error fetching category: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// -------------------------
// Ajouter une catégorie
// -------------------------
export const insertCategory = async (req, res) => {
  const { name, description, image } = req.body;

  try {
    const newCategory = await prisma.category.create({
      data: { name, description, image },
    });

    res.status(201).json(newCategory);
  } catch (err) {
    console.error("Error creating category: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// -------------------------
// Mettre à jour une catégorie
// -------------------------
export const updateCategory = async (req, res) => {
  const { id } = req.params;
  const { name, description, image } = req.body;

  try {
    const updatedCategory = await prisma.category.update({
      where: { id: parseInt(id) },
      data: { name, description, image },
    });

    res.status(200).json(updatedCategory);
  } catch (err) {
    console.error("Error updating category: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// -------------------------
// Supprimer une catégorie
// -------------------------
export const deleteCategory = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedCategory = await prisma.category.delete({
      where: { id: parseInt(id) },
    });

    res.status(200).json({ message: "Deleted Successfully!", deletedCategory });
  } catch (err) {
    console.error("Error deleting category: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
