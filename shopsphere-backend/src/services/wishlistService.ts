import db from "../configuration/db";

export const getWishlist = async (userId: number) => {
  const result = await db.any(
    "SELECT * FROM wishlist WHERE user_id = $1",
    [userId]
  );

  return result; 

};

export const addToWishlist = async (data: any) => {

  const exists = await db.query(
    "SELECT * FROM wishlist WHERE user_id=$1 AND product_id=$2",
    [data.userId, data.productId]
  );

  
  if (exists.length > 0) {
    throw { status: 409, message: "Already exists" };
  }

  const result = await db.query(
    `INSERT INTO wishlist 
     (user_id, product_id, product_title, product_description, product_image)
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
    [
      data.userId,
      data.productId,
      data.title,
      data.description,
      data.image
    ]
  );

  return result;
};


export const removeFromWishlist = async (id: number) => {
  await db.none(
    "DELETE FROM wishlist WHERE id=$1",
    [id]
  );
};


export const checkWishlist = async (userId: number, productId: number) => {

  const result = await db.any(
    "SELECT * FROM wishlist WHERE user_id=$1 AND product_id=$2",
    [userId, productId]
  );

  return result.length > 0;
};

