import { Link } from "react-router-dom";
import { useCart } from "../../../context";

export const CartCard = ({ product }) => {
  const cart = useCart();
  console.log(cart);

  const { increaseCart, decreaseCart, removeFromCart } = cart;

  return (
    <div className="flex flex-wrap justify-between border-b dark:border-slate-700 max-w-4xl m-auto p-2 mb-5">
      <div className="flex">
        <img className="w-32 rounded" src={product.poster} alt={product.name} />

        <div>
          <Link to={`products/${product.id}`}>
            <p className="text-lg ml-2 dark:text-slate-200">{product.name}</p>
          </Link>

          <p className="ml-4">${product.price}</p>

          <button
            onClick={() => removeFromCart(product)}
            className="text-base ml-2 text-red-400"
          >
            Remove
          </button>
          <div className="flex items-center ml-4">
            <button onClick={() => { decreaseCart(product); }} > - </button>
            <span className="mx-2">{product.quantity}</span>
            <button onClick={() => increaseCart(product)}> + </button>
          </div>
        </div>
      </div>

      <div className="text-lg m-2 dark:text-slate-200">
        <span className="ml-4">${product.price * product.quantity}</span>
      </div>
    </div>
  );
};
