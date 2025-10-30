import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increaseQty, decreaseQty, removeFromCart, clearCart } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

function CartPage() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? <p>No items in cart.</p> : (
        <>
          {cartItems.map(item => (
            <div key={item.id} style={{ borderBottom: '1px solid #ccc', marginBottom: '10px', paddingBottom: '10px' }}>
              <h4>{item.name}</h4>
              <p>₹{item.price} x {item.quantity}</p>
              <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
              <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
              <button onClick={() => dispatch(removeFromCart(item.id))}>Delete</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
          <button onClick={() => alert('Checkout Coming Soon!')}>Checkout</button>
          <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
          <Link to='/products'><button>Continue Shopping</button></Link>
        </>
      )}
    </div>
  );
}
export default CartPage;
