import React, { useEffect, useState } from "react";
import axios from "axios";

interface WishlistItem {
  id: number;
  product_id: number;
  product_title: string;
  product_description: string;
  product_image: string;
}

const Wishlist: React.FC = () => {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  
  // Fetch Wishlist

  const fetchWishlist = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/api/wishlist/1"
      );

      setWishlistItems(res.data || []);
    } catch (error) {
      console.log("Error fetching wishlist", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);




  const removeFromWishlist = async (id: number) => {
  try {
    await axios.delete(
      `http://localhost:5000/api/wishlist/${id}`
    );


    // Instant UI update
    setWishlistItems((prev) =>
      prev.filter((item) => item.id !== id)
    );

  } catch (error) {
    console.log("Error removing item", error);
  }
};

 

  const addToCart = async (item: WishlistItem) => {
  try {
    alert(`${item.product_title} added to cart`);

    await axios.delete(
      `http://localhost:5000/api/wishlist/${item.id}`
    );

    setWishlistItems((prev) =>
      prev.filter((i) => i.id !== item.id)
    );

  } catch (error) {
    console.log("Error moving to cart", error);
  }
};

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center">My Wishlist ❤️ </h2>


      {/* Loading State */}

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : wishlistItems.length === 0 ? (
        <p className="text-center text-muted">
          Your wishlist is empty.
        </p>
      ) : (
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {wishlistItems.map((item) => (
            <div className="col" key={item.id}>
              <div className="card shadow-sm">

                <img
                  src={item.product_image}
                  className="card-img-top"
                  alt={item.product_title}
                  style={{ height: "250px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <h5>{item.product_title}</h5>

                  <p className="card-text">
                    {item.product_description}
                  </p>

                  <div className="d-flex justify-content-between">
                    <button
                      className="btn btn-outline-success btn-sm"
                      onClick={() => addToCart(item)}
                    >
                      Add to Cart
                    </button>

                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      ❤️ Remove
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;