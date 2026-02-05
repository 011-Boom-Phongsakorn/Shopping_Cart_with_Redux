import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/carts/action";
import { removeQuanity } from "../redux/products/action";

const ProductItem = ({ product }) => {
  const { id, name, category, imageUrl, price, quantity } = product;
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    if (quantity > 0) {
      dispatch(addToCart(product));
      dispatch(removeQuanity(id));
    }
  };

  return (
    <div className="max-w-auto bg-[#1e252e] text-white rounded-xl overflow-hidden shadow-lg font-sans h-full flex flex-col">
      {/* Product Image Section */}
      <div className="relative">
        <img
          src={imageUrl || "https://via.placeholder.com/400"}
          alt={name}
          className="w-full h-48 object-cover opacity-90"
        />
        <span className="absolute top-3 right-3 bg-[#e843b0] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {category}
        </span>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-1 space-y-3">
        <h2 className="text-xl font-semibold text-gray-100">{name}</h2>

        <p className="text-sm text-gray-400 leading-relaxed flex-1">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

        <div className="flex justify-between items-center pt-4">
          <span
            className={`text-sm ${quantity > 0 ? "text-gray-400" : "text-red-500"}`}
          >
            {quantity > 0 ? `Available: ${quantity}` : "Out of Stock"}
          </span>
          <span className="text-lg font-bold text-gray-300">${price}</span>
        </div>

        {/* Action Button - เพิ่ม onClick */}
        <button
          onClick={handleAddToCart}
          disabled={quantity <= 0}
          className={`w-full mt-2 font-medium py-2 px-6 rounded-lg transition-all duration-200 
            ${
              quantity > 0
                ? "bg-[#7c83fd] hover:bg-[#6b72ed] text-white"
                : "bg-gray-600 cursor-not-allowed text-gray-400"
            }`}
        >
          {quantity > 0 ? "Buy Now" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
};

export default ProductItem;
