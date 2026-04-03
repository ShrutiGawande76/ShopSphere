import React, { useState, useEffect } from "react";
import axios from "axios";

const Cart: React.FC = () => {

  const [cartItems, setCartItems] = useState<any[]>([]);

useEffect(() => {
  const fetchCart = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/cart/1"
    );

    setCartItems(res.data); 
  };

  fetchCart();
}, []);

const removeItem = async (id: number) => {
  try {
    await axios.delete(`http://localhost:5000/api/cart/${id}`);

    setCartItems(prev => prev.filter(item => item.id !== id));
  } catch (error) {
    console.log("Error removing item", error);
  }
};

const changeQuantity = async (id: number, amount: number) => {
  const item = cartItems.find(i => i.id === id);
  if (!item) return;

  const newQty = item.quantity + amount;
  if (newQty < 1) return;

  try {
    await axios.put(
      `http://localhost:5000/api/cart/${id}`,
      { quantity: newQty }
    );

    setCartItems(prev =>
      prev.map(i =>
        i.id === id ? { ...i, quantity: newQty } : i
      )
    );

  } catch (error) {
    console.log("Error updating quantity", error);
  }
};

  const total = cartItems.reduce(
    (sum, item) => sum + item.product_price * item.quantity,
    0
  );

  return (
    <div className="container py-5">

      <h2 className="mb-4 text-center">Shopping Cart 🛒</h2>

      {cartItems.length === 0 ? (
        <h5 className="text-center">Your cart is empty</h5>
      ) : (
        <div className="row">

          {/* Cart Items */}
          <div className="col-md-8">

            {cartItems.map(item => (
              <div key={item.id} className="card mb-3 shadow-sm">

                <div className="row g-0">

                  <div className="col-md-8">

                    <div className="card-body">

                    <img
                      src={item.product_image}
                      alt={item.product_title}
                      className="img-fluid rounded-start"
                    />

                    <p>Price: ₹{item.product_price}</p>

                      {/* Quantity Controls */}
                      <div className="d-flex align-items-center mb-2">

                        <button
                          className="btn btn-outline-secondary btn-sm me-2"
                          onClick={() => changeQuantity(item.id, -1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          className="btn btn-outline-secondary btn-sm ms-2"
                          onClick={() => changeQuantity(item.id, 1)}
                        >
                          +
                        </button>

                      </div>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* Cart Summary */}
          <div className="col-md-4">

            <div className="card shadow-sm p-3">

              <h4>Cart Summary</h4>

              <hr />

              <h5>Total: ₹{total}</h5>

              <button
                className="btn btn-success w-100 mt-3"
                onClick={() => window.location.href = "/checkout"}
              >
                Proceed to Checkout
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Cart;