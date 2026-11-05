import styled from 'styled-components';
import { BaseButton } from '../../components/button/button.styles';

export const CheckoutContainer = styled.div`
  width: 100%;
  max-width: 960px;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  margin: 30px auto;
  background: #ffffff;
  padding: 40px;
  border-radius: 24px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 24px 16px;
    margin: 15px auto;
    border-radius: 16px;
  }
`;

export const CheckoutTitle = styled.h1`
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 30px;
  color: #0f172a;

  @media (max-width: 640px) {
    font-size: 24px;
    margin-bottom: 20px;
  }
`;

export const CheckoutHeader = styled.div`
  width: 100%;
  padding-bottom: 16px;
  display: flex;
  justify-content: space-between;
  border-bottom: 2px solid #f1f5f9;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #64748b;

  @media (max-width: 640px) {
    display: none;
  }
`;

export const HeaderBlock = styled.div`
  width: 23%;

  &:last-child {
    width: 8%;
    text-align: right;
  }
`;

export const Total = styled.div`
  margin-top: 30px;
  margin-left: auto;
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 16px 24px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;

  span.label {
    font-size: 15px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #64748b;
  }

  span.value {
    font-size: 32px;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.5px;
  }

  @media (max-width: 640px) {
    width: 100%;
    box-sizing: border-box;
    justify-content: space-between;
    padding: 14px 18px;
    margin-top: 20px;

    span.value {
      font-size: 26px;
    }
  }
`;

export const CheckoutActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 24px;

  @media (max-width: 640px) {
    width: 100%;
  }
`;

export const ProceedToPayButton = styled(BaseButton)`
  min-width: 240px;
  height: 52px;
  font-size: 15px;
  background: linear-gradient(135deg, #059669 0%, #10b981 100%);
  border: none;
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);

  &:hover {
    background: linear-gradient(135deg, #047857 0%, #059669 100%);
    box-shadow: 0 12px 28px rgba(16, 185, 129, 0.4);
    transform: translateY(-2px);
  }

  &:disabled {
    background: #94a3b8;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }

  @media (max-width: 640px) {
    width: 100%;
    min-width: unset;
  }
`;

export const EmptyCartNotice = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #64748b;
  font-size: 16px;

  h3 {
    font-family: var(--font-serif);
    font-size: 24px;
    color: #0f172a;
    margin-bottom: 8px;
  }
`;
