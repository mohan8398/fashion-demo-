import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../contexts/cart.context';
import FormInput from '../form-input/form-input.component';
import Button, { BUTTON_TYPE_CLASSES } from '../button/button.component';

import {
  GatewayContainer,
  GatewayHeader,
  SecurityBadge,
  PayButton,
  SuccessOverlay,
} from './payment-form.styles';

const PaymentForm = () => {
  const { cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [upiId, setUpiId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [countdown, setCountdown] = useState(4);

  // Auto redirect countdown to collection/shop page
  useEffect(() => {
    let timer;
    if (isSuccess) {
      if (countdown > 0) {
        timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      } else {
        navigate('/shop');
      }
    }
    return () => clearTimeout(timer);
  }, [isSuccess, countdown, navigate]);

  const handlePayment = (e) => {
    e.preventDefault();
    if (cartTotal === 0) return;

    setIsProcessing(true);

    // Simulate UPI payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setOrderId('UPI-' + Math.floor(100000 + Math.random() * 900000));
      clearCart();
    }, 1800);
  };

  if (isSuccess) {
    return (
      <GatewayContainer>
        <SuccessOverlay>
          <div className='checkmark'>✓</div>
          <h4>UPI Payment Successful!</h4>
          <p>
            Your payment of <strong>${cartTotal}</strong> has been confirmed via UPI.
          </p>
          <div className='order-id'>UPI Ref No: {orderId}</div>
          <div className='redirect-notice'>
            <span>Redirecting to collection page in {countdown}s...</span>
          </div>
          <div>
            <Button
              onClick={() => navigate('/shop')}
              buttonType={BUTTON_TYPE_CLASSES.inverted}
            >
              Go to Collection Now &rarr;
            </Button>
          </div>
        </SuccessOverlay>
      </GatewayContainer>
    );
  }

  return (
    <GatewayContainer>
      <GatewayHeader>
        <div className='title-group'>
          <h3>
            <span>📱</span> UPI Payment Gateway
          </h3>
          <p>Instant zero-fee transfer via Google Pay, PhonePe, Paytm or BHIM UPI</p>
        </div>
        <div className='badge-demo'>UPI Instant Active</div>
      </GatewayHeader>

      <form onSubmit={handlePayment}>
        <div style={{ textAlign: 'center', padding: '16px 0 20px' }}>
          <div
            style={{
              width: '180px',
              height: '180px',
              margin: '0 auto 16px',
              background: '#ffffff',
              border: '2px solid #e2e8f0',
              borderRadius: '20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              color: '#0f172a',
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
            }}
          >
            <span style={{ fontSize: '48px' }}>📲</span>
            <span style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '0.5px' }}>
              SCAN TO PAY
            </span>
            <span style={{ fontSize: '11px', color: '#64748b' }}>
              All UPI Apps Supported
            </span>
          </div>
          <p style={{ color: '#64748b', fontSize: '13px', margin: '0 auto', maxWidth: '320px', lineHeight: 1.4 }}>
            Scan the QR code with any UPI app on your phone, or enter your UPI ID below.
          </p>
        </div>

        <FormInput
          label='UPI ID / Virtual Payment Address (VPA)'
          type='text'
          required
          name='upiId'
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
          placeholder='e.g. yourname@okhdfcbank or 9876543210@paytm'
        />

        <PayButton type='submit' disabled={isProcessing || cartTotal === 0}>
          {isProcessing ? 'Verifying with UPI Network...' : `Pay $${cartTotal} via UPI`}
        </PayButton>
      </form>

      <SecurityBadge>
        <span className='lock'>🔒</span> Real-Time NPCI UPI Encrypted &bull; Instant Authorization
      </SecurityBadge>
    </GatewayContainer>
  );
};

export default PaymentForm;
