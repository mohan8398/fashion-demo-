import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import { CartContext } from '../../contexts/cart.context';
import CartItem from '../cart-item/cart-item.component';

import {
  BackdropOverlay,
  CartDropdownContainer,
  CartHeader,
  CartItems,
  EmptyMessage,
  CartFooter,
} from './cart-dropdown.styles';

const CartDropdown = () => {
  const { cartItems, cartTotal, cartCount, setIsCartOpen } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <>
      {/* Backdrop overlay - click to close */}
      <BackdropOverlay onClick={() => setIsCartOpen(false)} aria-hidden="true" />

      {/* Slide-in cart drawer */}
      <CartDropdownContainer role="dialog" aria-modal="true" aria-label="Shopping Bag">
        <CartHeader>
          <div className="title-wrap">
            <h3>Shopping Bag</h3>
            <span className="badge">{cartCount} items</span>
          </div>
          <button
            className="close-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close Shopping Bag"
          >
            &times;
          </button>
        </CartHeader>

        <CartItems>
          {cartItems.length ? (
            cartItems.map((item) => <CartItem key={item.id} cartItem={item} />)
          ) : (
            <EmptyMessage>
              <span className="lotus-icon" role="img" aria-label="Lotus">🪷</span>
              <h4>Your Bag is Empty</h4>
              <p>Discover our royal collection of Kanjeevaram and Banarasi handwoven heirlooms.</p>
            </EmptyMessage>
          )}
        </CartItems>

        {cartItems.length > 0 && (
          <CartFooter>
            <div className="shipping-hint">
              <span>✓ Complimentary Insured Delivery Included</span>
            </div>
            <div className="total-row">
              <span className="label">Estimated Total:</span>
              <span className="amount">
                {cartItems.some((item) => item.pricePlaceholder) ? '₹ [PRICE]' : `₹${cartTotal.toLocaleString('en-IN')}`}
              </span>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout &rarr;
            </button>
          </CartFooter>
        )}
      </CartDropdownContainer>
    </>
  );
};

export default CartDropdown;
