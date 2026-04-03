import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {categories}  from "../data/HomeData"

const Home: React.FC = () => {
  const navigate = useNavigate();

  const [wishlist, setWishlist] = React.useState<number[]>([]);

  const handleLogout = () => {
  const confirmLogout = window.confirm("Are you sure you want to logout?");

  if (confirmLogout) {
    localStorage.removeItem("user");
    navigate("/login");
  }
};

  const products = Array.from({ length: 50 }, (_, i) => {
  const item = categories[i % categories.length];

  return {
    id: i + 1,
    title: `${item.name} ${i + 1}`,
    description:
      "Premium quality product with modern design and best performance.",
    image: item.image,
  };
});


React.useEffect(() => {
  const fetchWishlist = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/wishlist/1"
      );


      if (!Array.isArray(res.data)) {
        console.log("Invalid wishlist data");
        return;
      }

      const ids = res.data.map((item: any) =>
        Number(item.product_id)
      );

      setWishlist(ids);

    } catch (error: any) {
      console.log("Error fetching wishlist", error?.response?.data || error.message);
    }
  };

  fetchWishlist();
}, []);


const toggleWishlist = async (product: any) => {
  const userId = 1;
  const isWishlisted = wishlist.includes(product.id);

  try {
    if (isWishlisted) {

      const res = await axios.get(
        `http://localhost:5000/api/wishlist/${userId}`
      );

      if (!Array.isArray(res.data)) return;

      const item = res.data.find(
        (i: any) =>
          Number(i.product_id) === Number(product.id)
      );

      if (!item) {
        console.log("Item not found in wishlist");
        return;
      }

      await axios.delete(
        `http://localhost:5000/api/wishlist/${item.id}`
      );

      setWishlist((prev) =>
        prev.filter((id) => id !== product.id)
      );

    } else {

      await axios.post(
        "http://localhost:5000/api/wishlist",
        {
          userId,
          productId: product.id,
          title: product.title,
          description: product.description,
          image: product.image
        }
      );

      setWishlist((prev) => [...prev, product.id]);
    }

  } catch (error: any) {
    console.log(
      "Error toggling wishlist",
      error?.response?.data || error.message
    );
  }
};

const addToCart = async (product: any) => {
  try {
    await axios.post("http://localhost:5000/api/cart", {
      userId: 1,
      productId: product.id,
      title: product.title,
      price: 99 + product.id,
      image: product.image
    });

    alert("Added to cart 🛒");

  } catch (error: any) {
    console.log(
      "Cart error",
      error?.response?.data || error.message
    );
  }
};


  return (
    <>
      <header>
        <div className="collapse bg-dark" id="navbarHeader">
          <div className="container">
            <div className="row">
              <div className="col-sm-8 col-md-7 py-4">
                <h4 className="text-white">About</h4>
                <p className="text-muted">
                  ShopSphere is your one-stop destination for premium gadgets
                  and accessories. Quality products at affordable prices.
                </p>
              </div>
                  <div className="col-sm-4 offset-md-1 py-4">
                  <h4 className="text-white">Account</h4>

                  <ul className="nav flex-column">
                    <li className="nav-item">
                     <button 
                        className="nav-link text-white border-0 bg-transparent"
                        onClick={() => navigate("/profile")}
                      >
                        Profile
                      </button>
                    </li>

                    <li className="nav-item">
                      <button 
                        className="nav-link text-white border-0 bg-transparent"
                        onClick={() => navigate("/wishlist")}
                      >
                        Wishlist
                      </button>
                    </li>

                    <li className="nav-item">
                      <button 
                         className="nav-link text-white border-0 bg-transparent"
                         onClick={() => navigate("/orders")}
                        >
                        Orders
                      </button>
                    </li>

                    <li className="nav-item">
                      <button 
                        className="nav-link text-white border-0 bg-transparent"
                        onClick={() => navigate("/cart")}
                      >
                        Cart
                      </button>
                    </li>

                    <li className="nav-item">
                      <button
                        className="nav-link text-danger border-0 bg-transparent"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        <div className="navbar navbar-dark bg-dark shadow-sm">
          <div className="container">
            <span className="navbar-brand d-flex align-items-center">
              <strong>ShopSphere</strong>
            </span>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarHeader"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="py-5 text-center container">
          <div className="row py-lg-5">
            <div className="col-lg-6 col-md-8 mx-auto">
              <h1 className="fw-light">Welcome to ShopSphere</h1>
              <p className="lead text-muted">
                Discover amazing products curated just for you.
              </p>
             <p className="d-flex flex-wrap justify-content-center gap-2">
              <button 
                  className="btn btn-outline-dark"
                  onClick={() => navigate("/digital")}
                >
                  Digital
                </button>

              <button 
                  className="btn btn-outline-dark"
                  onClick={() => navigate("/clothes")}
                >
                  Clothes
                </button>
              
               <button 
                  className="btn btn-outline-dark"
                  onClick={() => navigate("/jewellery")}
                >
                  Jewellery
                </button>

                <button 
                  className="btn btn-outline-dark"
                  onClick={() => navigate("/shoes")}
                >
                  Shoes
                </button>
              
              <button 
                  className="btn btn-outline-dark"
                  onClick={() => navigate("/beauty")}
                >
                  Beauty
                </button>
            </p>
            </div>
          </div>
        </section>


        {/* Album Section */}
        <div className="album py-5 bg-light">
          <div className="container">
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
              {products.map((product) => (
                <div className="col" key={product.id}>
                  
                  {/* CLICKABLE CARD */}
                  <div
                    className="card shadow-sm"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate(`/product/${product.id}`)}
                  >
                    <img
                      src={product.image}
                      className="card-img-top"
                      alt={product.title}
                      style={{ height: "250px", objectFit: "cover" }}
                    />

                    <div className="card-body">
                      <h5>{product.title}</h5>
                      <p className="card-text">{product.description}</p>

                      <div className="d-flex justify-content-between align-items-center">
                        <div className="btn-group">

                          {/* Wishlist Button */}
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={(e) => {
                              e.stopPropagation(); 
                              toggleWishlist(product);
                            }}
                          >
                            <i
                              className={
                                wishlist.includes(product.id)
                                  ? "bi bi-heart-fill text-danger"
                                  : "bi bi-heart"
                              }
                            ></i>
                          </button>

                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(product);
                            }}
                          >
                            Add to Cart
                          </button>

                        </div>

                        <small className="text-muted">$99</small>
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>

        </main>

      {/* Footer */}
      <footer className="text-muted py-5">
        <div className="container text-center">
          <p className="mb-1">
            © 2026 ShopSphere — Built with React & Bootstrap
          </p>
          <p className="mb-0">
            <button
              className="btn btn-link"
              onClick={() => window.scrollTo(0, 0)}
            >
              Back to top
            </button>
          </p>
        </div>
      </footer>
    </>
  );
};

export default Home;