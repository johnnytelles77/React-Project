import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { useCarritoContext } from '../context/CartContext.jsx';
import { Link } from 'react-router-dom';

const CartWidget = () => {
  const { getItemQuantity } = useCarritoContext();

  return (
    <Link to="/cart" className="group inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-rose-200 hover:text-rose-500">
      <FontAwesomeIcon icon={faShoppingCart} className="text-slate-500 group-hover:text-rose-500" />
      <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs font-semibold text-rose-500">
        {getItemQuantity()}
      </span>
    </Link>
  );
};

export default CartWidget;
