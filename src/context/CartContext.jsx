import { createContext, useContext, useReducer } from "react";
import { cartReducer } from "../reducers";

const cartInitialState = {
  cartList: [],
  total: 0
};

const CartContext = createContext(cartInitialState);

export const CartProvider = ({ children }) => {

  const [state, dispatch] = useReducer(cartReducer, cartInitialState);

  // ADD PRODUCT
  function addToCart(product){

    const exist = state.cartList.find(item => item.id === product.id);

    let updatedList;

    if(exist){
      updatedList = state.cartList.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    } 
    else{
      updatedList = [...state.cartList, { ...product, quantity: 1 }]
    }

    const updatedTotal = updatedList.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        products: updatedList,
        total: updatedTotal
      }
    })
  }

  // REMOVE PRODUCT
  function removeFromCart(product){

    const updatedList = state.cartList.filter(
      item => item.id !== product.id
    );

    const updatedTotal = updatedList.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    dispatch({
      type: "REMOVE_FROM_CART",
      payload: {
        products: updatedList,
        total: updatedTotal
      }
    })
  }

  // INCREASE QUANTITY
  function increaseCart(product){

    const updatedList = state.cartList.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    const updatedTotal = updatedList.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    dispatch({
      type: "INCREASE_CART",
      payload: {
        products: updatedList,
        total: updatedTotal
      }
    })
  }

  // DECREASE QUANTITY
  function decreaseCart(product){

    const updatedList = state.cartList
      .map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0);

    const updatedTotal = updatedList.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    dispatch({
      type: "DECREASE_CART",
      payload: {
        products: updatedList,
        total: updatedTotal
      }
    })
  }

  // CLEAR CART
  function clearCart(){
    dispatch({
      type: "CLEAR_CART",
      payload: {
        products: [],
        total: 0
      }
    })
  }

  const value = {
    cartList: state.cartList,
    total: state.total,
    addToCart,
    increaseCart,
    decreaseCart,
    removeFromCart,
    clearCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext);
  return context;
};