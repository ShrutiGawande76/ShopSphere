import db from "../configuration/db";

export const placeOrder = async (data: any) => {
  const { userId, items, total, paymentMethod } = data;

  // Create order

  const order = await db.one(
    `INSERT INTO orders (user_id, total_amount, payment_method)
     VALUES ($1,$2,$3)
     RETURNING *`,
    [userId, total, paymentMethod]
  );

  // Insert order items

  for (let item of items) {
  await db.none(
    `INSERT INTO order_items 
    (order_id, product_id, product_title, product_price, product_image, quantity)
    VALUES ($1,$2,$3,$4,$5,$6)`,
    [
      order.id,
      item.product_id || item.id,   
      item.product_title,
      item.product_price,
      item.product_image,
      item.quantity || 1           
    ]
  );
}

  await db.none("DELETE FROM cart WHERE user_id=$1", [userId]);

  return order;
};



export const getOrders = async (userId: number) => {
  try {
    const orders = await db.any(
      "SELECT * FROM orders WHERE user_id=$1",
      [userId]
    );

    const result = [];

    for (let order of orders) {
      let items = [];

      try {
        items = await db.any(
          "SELECT * FROM order_items WHERE order_id=$1",
          [order.id]
        );
      } catch (err) {
        console.log("ITEM ERROR:", err);
      }

      result.push({
        ...order,
        items
      });
    }

    return result;

  } catch (error) {
    throw error;
  }
};