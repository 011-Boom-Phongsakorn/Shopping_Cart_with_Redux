import React from "react";
import { useSelector, useDispatch } from "react-redux";

const Navbar = () => {
  const dispatch = useDispatch();

  // ดึงสินค้าในตะกร้ามานับจำนวนรวม (Badge)
  const cartItems = useSelector((state) => state.carts);
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="navbar bg-[#2d2d44] text-white shadow-lg px-4 md:px-10">
      <div className="flex-1">
        <button
          onClick={() => dispatch({ type: "HOME" })}
          className="btn btn-ghost text-xl font-bold tracking-tight"
        >
          SE Shopping Cart
        </button>
      </div>

      <div className="flex-none flex items-center gap-6">
        <button
          className="hover:text-blue-400 transition-colors font-medium"
          onClick={() => dispatch({ type: "HOME" })}
        >
          Home
        </button>

        <div
          className="indicator cursor-pointer"
          onClick={() => dispatch({ type: "CART" })}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          {totalItems > 0 && (
            <span className="badge badge-sm indicator-item bg-blue-500 border-none text-white">
              {totalItems}
            </span>
          )}
        </div>

        <div className="w-10 h-10 rounded-full border border-gray-500 overflow-hidden">
          <img
            src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
            alt="user"
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
 