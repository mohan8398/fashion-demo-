import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../contexts/cart.context';
import PaymentForm from '../../components/payment-form/payment-form.component';

import {
  PaymentPageContainer,
  GatewaySection,
  SummaryPanel,
  BackLink,
} from './payment.styles';

const Payment = () => {
  const { cartItems, cartTotal, cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div>
      <BackLink onClick={() => navigate('/checkout')}>
        &larr; Back to Order Details
      </BackLink>
      <PaymentPageContainer>
        <SummaryPanel>
          <h3>
            <span>Order Summary</span>
            <span className='badge'>{cartCount} items</span>
          </h3>

          <div className='item-list'>
            {cartItems.map((item) => (
              <div key={item.id} className='order-row'>
                <img src={item.imageUrl} alt={item.name} />
                <div className='info'>
                  <div className='name'>{item.name}</div>
                  <div className='qty'>Qty: {item.quantity} &bull; ${item.price} each</div>
                </div>
                <div className='price'>${item.quantity * item.price}</div>
              </div>
            ))}
          </div>

          <div className='pricing-breakdown'>
            <div className='row'>
              <span>Subtotal</span>
              <span>${cartTotal}</span>
            </div>
            <div className='row highlight'>
              <span>Shipping & Handling</span>
              <span>Complimentary</span>
            </div>
            <div className='row'>
              <span>Estimated Tax</span>
              <span>$0.00</span>
            </div>
            <div className='total-row'>
              <span className='label'>Total Due:</span>
              <span className='amount'>${cartTotal}</span>
            </div>
          </div>
        </SummaryPanel>

        <GatewaySection>
          <PaymentForm />
        </GatewaySection>
      </PaymentPageContainer>
    </div>
  );
};

export default Payment;
