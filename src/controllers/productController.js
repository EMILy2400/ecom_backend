import prisma from "../config/prisma.js";

// GET ALL PRODUCTS
export const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: { category: true } // Pour afficher la catégorie du produit
    });
    res.status(200).json(products);
  } catch (err) {
    console.error("Error fetching products: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// GET PRODUCT BY ID
export const getProductById = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) },
      include: { category: true },
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (err) {
    console.error("Error fetching product: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// INSERT ONE PRODUCT
export const insertProduct = async (req, res) => {
  const { titre, description, prix, qStock, sku, image, categoryId } = req.body;

  try {
    const newProduct = await prisma.product.create({
      data: { 
        titre,
        description,
        prix,
        qStock,
        sku,
        image,               // URL de l’image
        categoryId: categoryId ? parseInt(categoryId) : null
      },
    });

    res.status(201).json(newProduct);
  } catch (err) {
    console.error("🔥 Erreur exacte :", err);
    res.status(500).json({ error: err.message });
  }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { titre, description, prix, qStock, sku, image, categoryId } = req.body;

  try {
    const updatedProduct = await prisma.product.update({
      where: { id: parseInt(id) },
      data: { 
        titre,
        description,
        prix,
        qStock,
        sku,
        image,
        categoryId: categoryId ? parseInt(categoryId) : null,
      },
    });

    res.status(200).json(updatedProduct);
  } catch (err) {
    console.error("Error updating product: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// INSERT MANY PRODUCTS
export const insertManyProduct = async (req, res) => {
  const { productsList } = req.body;

  try {
    const newProductsList = await prisma.product.createManyAndReturn({
      data: productsList, // Chaque produit doit inclure categoryId
    });

    res.status(201).json(newProductsList);
  } catch (err) {
    console.error("Error creating products:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.product.delete({
      where: { id: parseInt(id) },
    });

    res.send("Deleted Successfully!");
  } catch (err) {
    console.error("Error deleting product: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
