import React, { useEffect, useState } from "react";
import axios from "axios";

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);

 useEffect(() => {
  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/orders/1"
      );

      setOrders(res.data);
    } catch (error) {
      console.log("Error fetching orders", error);
    }
  };

  fetchOrders();
}, []);

  return (
    <div className="container py-5">

      <h2 className="mb-4 text-center">My Orders 📦</h2>

      {orders.length === 0 ? (
        <h5 className="text-center">No orders yet</h5>
      ) : (
        <div className="row g-4">

          {orders.map((order) => (
            <div className="col-md-6" key={order.id}>

              <div className="card shadow-sm p-3">

                <h5>Order ID: {order.id}</h5>
                <p>Total: ₹{order.total_amount}</p>
                <p>Payment: {order.payment_method}</p>
                <p className="text-muted">
                  Date: {new Date(order.created_at).toLocaleString()}
                </p>

                <hr />

                {/* Order Items */}
                {order.items && order.items.length > 0 ? (
                  order.items.map((item: any) => (
                    <div
                      key={item.id}
                      className="d-flex justify-content-between align-items-center mb-2"
                    >
                      <div className="d-flex align-items-center gap-2">

                        <img
                          src={item.product_image}
                          alt={item.product_title}
                          style={{
                            width: "60px",
                            height: "60px",
                            objectFit: "cover"
                          }}
                        />

                        <span>
                          {item.product_title} (x{item.quantity})
                        </span>

                      </div>

                      <span>
                        ₹{item.product_price * item.quantity}
                      </span>

                    </div>
                  ))
                ) : (
                  <p>No items found</p>
                )}

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
};

export default Orders;