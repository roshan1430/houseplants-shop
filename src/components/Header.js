import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const cartCount = useSelector(state => state.cart.items.reduce((acc, item) => acc + item.quantity, 0));
  return (
    <header>
      <h2>🌿 Houseplants Shop</h2>
      <nav>
        <Link to='/products'>Products</Link> | {' '}
        <Link to='/cart'>Cart ({cartCount})</Link>
      </nav>
    </header>
  );
}
export default Header;
