import React, { useEffect, useState } from "react";
import axios from "axios";

const Checkout: React.FC = () => {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [paymentMethod, setPaymentMethod] = useState("COD");

  useEffect(() => {
  const loadData = async () => {
    const buyNowData = localStorage.getItem("buyNow");

    if (buyNowData) {
      const parsed = JSON.parse(buyNowData);
      console.log("BUY NOW DATA:", parsed);

      setCartItems(parsed);

      localStorage.removeItem("buyNow");
    } else {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/cart/1"
        );

        console.log("CART DATA:", res.data);

        setCartItems(res.data);
      } catch (error) {
        console.log("Error fetching cart", error);
      }
    }
  };

  loadData();
}, []);


const total = cartItems.reduce(
  (sum, item) =>
    sum + (Number(item.product_price) || 0) * (item.quantity || 1),
  0
);

  
  const placeOrder = async () => {
  try {
    await axios.post("http://localhost:5000/api/orders", {
      userId: 1,
      items: cartItems,
      total,
      paymentMethod
    });

    alert("Order placed successfully ✅");

    setCartItems([]);

  } catch (error) {
    console.log("Order error", error);
  }
};

  return (
    <div className="container py-5">

      <h2 className="text-center mb-4">Checkout 💳</h2>

      <div className="card p-3 mb-4">
        <h4>Order Summary</h4>
        {cartItems.map(item => (
          <div key={item.id} className="d-flex justify-content-between">
            <span>{item.product_title} (x{item.quantity})</span>
            <span>₹{item.product_price * item.quantity}</span>
          </div>
        ))}

        <hr />
        <h5>Total: ₹{total}</h5>
      </div>



      <div className="card p-3 mb-4">
        <h4>Select Payment Method</h4>

        <div>
          <input
            type="radio"
            value="COD"
            checked={paymentMethod === "COD"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <label className="ms-2">Cash on Delivery</label>
        </div>

        <div>
          <input
            type="radio"
            value="UPI"
            checked={paymentMethod === "UPI"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <label className="ms-2">UPI Payment</label>
        </div>
      </div>

    
      <button
        className="btn btn-success w-100"
        onClick={placeOrder}
      >
        Place Order
      </button>

    </div>
  );
};

export default Checkout;