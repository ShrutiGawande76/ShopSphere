import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { categories } from "../data/HomeData";

import { digitalCategories } from "../data/DigitalData";
import { clothesCategories } from "../data/ClothsData";
import { jewelleryCategories } from "../data/JewelleryData";
import { shoesCategories } from "../data/ShoesData";
import { beautyCategories } from "../data/BeautyData";
import { useNavigate } from "react-router-dom";



const ProductDetails: React.FC = () => {
  const navigate = useNavigate();

  const { id, category } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
  const index = Number(id) - 1;

  let selectedCategory: any[] = [];

  if (!category) {
  selectedCategory = categories;

} else {
  switch (category) {
    case "digital":
      selectedCategory = digitalCategories;
      break;
    case "clothes":
      selectedCategory = clothesCategories;
      break;
    case "jewellery":
      selectedCategory = jewelleryCategories;
      break;
    case "shoes":
      selectedCategory = shoesCategories;
      break;
    case "beauty":
      selectedCategory = beautyCategories;
      break;
    default:
      selectedCategory = categories;
  }
}

  const item =
    selectedCategory[index % selectedCategory.length];

  const data = {
    id: Number(id),
    title: `${item.name} ${id}`,
    description:
      "Premium quality product with modern design and best performance.",
    image: item.image,
    price: 99 + Number(id)
  };

  setProduct(data);

}, [id, category]);


  const toggleWishlist = async () => {
  try {
    await axios.post("http://localhost:5000/api/wishlist", {
      userId: 1,
      productId: product.id,
      title: product.title,
      description: product.description,
      image: product.image
    });

    alert("Added to wishlist ❤️");
  } catch {
    alert("Already in wishlist");
  }
}; 



const addToCart = async () => {

  if (isAdding) return;

  setIsAdding(true);

  try {

    await axios.post("http://localhost:5000/api/cart", {
      userId: 1,
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.image
    });

    alert("Added to cart 🛒");

  } catch (error: any) {
    console.log("Cart error", error);
  } finally {
    setIsAdding(false);
  }
};

 const buyNow = () => {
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


  if (!product) return <p>Loading...</p>;

  return (
    <div className="container py-5">
      <div className="row">

        {/* IMAGE */}
        <div className="col-md-6">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid"
          />
        </div>

        {/* DETAILS */}
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p className="text-muted">{product.description}</p>

          <h4 className="text-success">₹{product.price}</h4>

          <div className="mt-4 d-flex gap-3">
            
            <button
              className="btn btn-warning"
              onClick={buyNow}
            >
              Buy Now
            </button>

            <button
              type="button"
              className="btn btn-success"
              onClick={addToCart}
            >
              Add to Cart
            </button>

            <button
              className="btn btn-outline-danger"
              onClick={toggleWishlist}
            >
              ❤️ Wishlist
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;