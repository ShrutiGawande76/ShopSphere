import db from "../configuration/db";

export const getCart = async (userId: number) => {
  return await db.any(
    "SELECT * FROM cart WHERE user_id = $1",
    [userId]
  );
};

export const addToCart = async (data: any) => {
  try {
    const result = await db.one(
      `INSERT INTO cart 
      (user_id, product_id, product_title, product_price, product_image, quantity)
      VALUES ($1,$2,$3,$4,$5,$6)
      RETURNING *`,
      [
        data.userId,
        data.productId,
        data.title,
        data.price,
        data.image,
        data.quantity,
        1
      ]
    );

    return result;

  } catch (error) {
    throw error;
  }
};

export const removeFromCart = async (id: number) => {
  await db.none("DELETE FROM cart WHERE id=$1", [id]);
};

export const updateQuantity = async (id: number, quantity: number) => {
  await db.none(
    "UPDATE cart SET quantity=$1 WHERE id=$2",
    [quantity, id]
  );
};