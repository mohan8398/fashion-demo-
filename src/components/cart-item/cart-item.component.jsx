import { useContext } from 'react';
import { CartContext } from '../../contexts/cart.context';
import { CartItemContainer, ItemDetails } from './cart-item.styles';

const CartItem = ({ cartItem }) => {
  const { name, imageUrl, price, quantity, pricePlaceholder } = cartItem;
  const { addItemToCart, removeItemToCart } = useContext(CartContext);

  return (
    <CartItemContainer>
      <img src={imageUrl} alt={name} />
      <ItemDetails>
        <span className="name">{name}</span>
        <span className="price">{pricePlaceholder ? '₹ [PRICE]' : `₹${(price * quantity).toLocaleString('en-IN')}`}</span>
        <div className="qty-row">
          <button
            className="stepper-btn"
            onClick={() => removeItemToCart(cartItem)}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="qty-num">{quantity}</span>
          <button
            className="stepper-btn"
            onClick={() => addItemToCart(cartItem)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </ItemDetails>
    </CartItemContainer>
  );
};

export default CartItem;
