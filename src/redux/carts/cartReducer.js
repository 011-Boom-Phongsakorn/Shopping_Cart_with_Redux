import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
} from "./actionTypes";

import { initialState } from "./initialState";

const nextId = (items) => {
  return items.reduce((id, item) => Math.max(id, item.id), -1) + 1;
};

// 1. แก้ไขฟังก์ชันค้นหาให้ใช้ productId
const findProductInCart = (state, action) => {
  // ต้องเทียบ productId ในตะกร้า กับ id ที่ส่งมาจากหน้า Home
  return state.find((product) => product.productId === action.payload.id);
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const existingProduct = findProductInCart(state, action);

      if (existingProduct) {
        // CASE 1: ถ้าเจอสินค้าเดิม (หาเจอผ่าน productId) ให้ map เพื่อเพิ่มแค่ quantity
        return state.map((p) =>
          p.productId === action.payload.id
            ? { ...p, quantity: p.quantity + 1 }
            : p,
        );
      }

      // CASE 2: ถ้าหาไม่เจอจริงๆ ถึงค่อยเพิ่มแถวใหม่ (Row ใหม่)
      return [
        ...state,
        {
          ...action.payload,
          id: nextId(state), // ID ลำดับในตะกร้า (เอาไว้ใช้ลบ/เพิ่มในหน้า MyCart)
          productId: action.payload.id, // เก็บ ID จริงของสินค้าไว้สำหรับเช็คซ้ำครั้งต่อไป
          quantity: 1,
        },
      ];
    }
    case REMOVE_FROM_CART:
      return state.filter((product) => product.id != action.payload);

    case INCREASE_QUANTITY:
      return state.map((product) => {
        if (product.id === action.payload) {
          return { ...product, quantity: product.quantity + 1 };
        } else {
          return product;
        }
      });

    case DECREASE_QUANTITY:
      return state.map((product) => {
        if (product.id === action.payload) {
          return { ...product, quantity: product.quantity - 1 };
        } else {
          return product;
        }
      });

    default:
      return state;
  }
};

export default cartReducer;
