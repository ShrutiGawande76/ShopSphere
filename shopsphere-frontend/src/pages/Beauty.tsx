import React, { useState } from "react";
import { beautyCategories } from "../data/BeautyData";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

const Beauty: React.FC = () => {

  const navigate = useNavigate();
  const [wishlist, setWishlist] = useState<number[]>([]);

  // Generate 100 beauty products
  const allProducts: Product[] = Array.from({ length: 100 }, (_, i) => {
    const product = beautyCategories[i % beautyCategories.length];

    return {
      id: i + 1,
      title: `${product.name} Item ${i + 1}`,
      price: Math.floor(Math.random() * 2000) + 200,
      image: product.image
    };
  });

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  const totalPages = Math.ceil(allProducts.length / productsPerPage);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = allProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const pages: (number | string)[] = [];


  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);

    if (currentPage > 3) pages.push("...");

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) pages.push(i);

    if (currentPage < totalPages - 2) pages.push("...");

    pages.push(totalPages);
  }


  React.useEffect(() => {
  const fetchWishlist = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/wishlist/1"
      );

      if (!Array.isArray(res.data)) return;

      const ids = res.data.map((item: any) =>
        Number(item.product_id)
      );

      setWishlist(ids);

    } catch (error) {
      console.log("Error fetching wishlist");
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

      const item = res.data.find(
        (i: any) => Number(i.product_id) === product.id
      );

      if (item) {
        await axios.delete(
          `http://localhost:5000/api/wishlist/${item.id}`
        );
      }

      setWishlist(prev =>
        prev.filter(id => id !== product.id)
      );

    } else {
      await axios.post(
        "http://localhost:5000/api/wishlist",
        {
          userId,
          productId: product.id,
          title: product.title,
          description: "Beauty product",
          image: product.image
        }
      );

      setWishlist(prev => [...prev, product.id]);
    }

  } catch (error) {
    console.log("Wishlist error");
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


const buyNow = (product: Product) => {
  const singleProduct = [
    {
      product_id: product.id,
      product_title: product.title,
      product_price: product.price,
      product_image: product.image,
      quantity: 1
    }
  ];

  
  localStorage.setItem("buyNow", JSON.stringify(singleProduct));

  navigate("/checkout");
};


  return (
    <div className="container py-5">

      <h2 className="text-center mb-4">Beauty Products</h2>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">

        {currentProducts.map((product) => (
          <div className="col" key={product.id}>

            <div className="card shadow-sm h-100"
            style={{ cursor: "pointer" }}
            onClick={() => navigate(`/product/beauty/${product.id}`)}
            >

              <img
                src={product.image}
                className="card-img-top"
                alt={product.title}
                style={{ height: "220px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column">

                <h6>{product.title}</h6>

                <p className="text-success fw-bold">
                  ₹{product.price}
                </p>

                <div className="d-flex gap-2 mt-auto">

                  <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      buyNow(product);
                    }}
                  >
                    Buy
                  </button>

                 <button
                    className="btn btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                  >
                    Add to cart
                  </button>


                    <button
                      className="btn btn-outline-danger ms-auto"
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

                </div>

              </div>

            </div>

          </div>
        ))}

      </div>
      

      {/* Pagination */}

      <div className="d-flex justify-content-center align-items-center mt-4">

        <button
          className="btn btn-outline-dark me-2"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        {pages.map((page, idx) =>
          page === "..." ? (
            <span key={idx} className="mx-2">...</span>
          ) : (
            <button
              key={idx}
              className={`btn mx-1 ${
                currentPage === page ? "btn-dark" : "btn-outline-dark"
              }`}
              onClick={() => setCurrentPage(Number(page))}
            >
              {page}
            </button>
          )
        )}

        <button
          className="btn btn-outline-dark ms-2"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
};

export default Beauty;