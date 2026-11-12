import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import { CartContext } from '../../contexts/cart.context';

import CheckoutItem from '../../components/checkout-item/checkout-item.component';

import {
  CheckoutContainer,
  CheckoutTitle,
  CheckoutHeader,
  HeaderBlock,
  Total,
  CheckoutActions,
  ProceedToPayButton,
  EmptyCartNotice,
} from './checkout.styles';

const Checkout = () => {
  const { cartItems, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  const handleProceedToPayment = () => {
    navigate('/payment');
  };

  return (
    <CheckoutContainer>
      <CheckoutTitle>Shopping Bag & Checkout</CheckoutTitle>

      {cartItems.length === 0 ? (
        <EmptyCartNotice>
          <h3>Your bag is currently empty</h3>
          <p>Explore our latest arrivals and add your favorite apparel to your bag.</p>
        </EmptyCartNotice>
      ) : (
        <>
          <CheckoutHeader>
            <HeaderBlock>
              <span>Product</span>
            </HeaderBlock>
            <HeaderBlock>
              <span>Description</span>
            </HeaderBlock>
            <HeaderBlock>
              <span>Quantity</span>
            </HeaderBlock>
            <HeaderBlock>
              <span>Price</span>
            </HeaderBlock>
            <HeaderBlock>
              <span>Remove</span>
            </HeaderBlock>
          </CheckoutHeader>

          {cartItems.map((cartItem) => (
            <CheckoutItem key={cartItem.id} cartItem={cartItem} />
          ))}

          <Total>
            <span className='label'>Total Amount:</span>
            <span className='value'>
              {cartItems.some((item) => item.pricePlaceholder) ? '₹ [PRICE]' : `₹${cartTotal.toLocaleString('en-IN')}`}
            </span>
          </Total>

          <CheckoutActions>
            <ProceedToPayButton onClick={handleProceedToPayment}>
              Proceed to Pay &rarr;
            </ProceedToPayButton>
          </CheckoutActions>
        </>
      )}
    </CheckoutContainer>
  );
};

export default Checkout;
