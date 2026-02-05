import React from "react";
import { useSelector } from "react-redux";
import CartItem from "../componants/CartItem";

const MyCart = () => {
  const cartItems = useSelector((state) => state.carts);

  // คำนวณราคา
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const shipping = cartItems.length > 0 ? 4.99 : 0;
  const total = subtotal + shipping;

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-8">Shopping Cart</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* รายการสินค้า */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.length > 0 ? (
            cartItems.map((item) => <CartItem key={item.id} item={item} />)
          ) : (
            <div className="text-gray-400 py-20 text-center bg-[#2d2d44] rounded-xl border border-dashed border-gray-600">
              Your cart is empty
            </div>
          )}
        </div>

        {/* สรุปยอดเงิน */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 shadow-xl sticky top-24">
            <div className="space-y-4 border-b pb-6 text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold">${shipping.toFixed(2)}</span>
              </div>
            </div>

            <div className="py-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 font-bold text-lg">Total</span>
                <div className="text-right">
                  <p className="text-2xl font-black text-[#4b5563]">
                    ${total.toLocaleString()} USD
                  </p>
                  <p className="text-orange-400 text-xs font-medium">
                    including VAT
                  </p>
                </div>
              </div>
            </div>

            <button
              className="w-full bg-[#4285f4] hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-all active:scale-[0.98]"
              disabled={cartItems.length === 0}
            >
              Check out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyCart;
