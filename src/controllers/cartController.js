import prisma from "../config/prisma.js"; // Import du client Prisma

// Récupérer le panier d'un utilisateur
export const getCart = async (req, res) => {
  const { userId } = req.params;
  try {
    const cart = await prisma.cart.findMany({
      where: { userId: parseInt(userId) },
      include: { product: true },
    });
    res.status(200).json(cart);
  } catch (err) {
    console.error("Error fetching cart: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Ajouter un produit au panier
export const addToCart = async (req, res) => {
  const { userId, productId, quantity } = req.body;
  try {
    const existing = await prisma.cart.findFirst({
      where: { userId: parseInt(userId), productId: parseInt(productId) },
    });

    if (existing) {
      const updated = await prisma.cart.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity },
      });
      return res.status(200).json(updated);
    }

    const newCartItem = await prisma.cart.create({
      data: {
        userId: parseInt(userId),
        productId: parseInt(productId),
        quantity: quantity || 1,
      },
    });
    res.status(201).json(newCartItem);
  } catch (err) {
    console.error("Error adding to cart: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Mettre à jour la quantité dans le panier
export const updateCart = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;
  try {
    const updatedCart = await prisma.cart.update({
      where: { id: parseInt(id) },
      data: { quantity },
    });
    res.status(200).json(updatedCart);
  } catch (err) {
    console.error("Error updating cart: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Supprimer un produit du panier
export const deleteFromCart = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedCart = await prisma.cart.delete({
      where: { id: parseInt(id) },
    });
    res.status(200).json({ message: "Deleted Successfully!", deletedCart });
  } catch (err) {
    console.error("Error deleting from cart: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
