import styled from 'styled-components';
import { BaseButton } from '../button/button.styles';

export const GatewayContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.04);
  position: relative;
  overflow: hidden;
  box-sizing: border-box;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #10b981, #3b82f6, #6366f1);
  }

  @media (max-width: 640px) {
    padding: 20px 16px;
    border-radius: 16px;
  }
`;

export const GatewayHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 12px;

  .title-group {
    h3 {
      font-family: var(--font-serif);
      font-size: 22px;
      margin: 0;
      color: #0f172a;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    p {
      margin: 4px 0 0;
      color: #64748b;
      font-size: 13px;
    }
  }

  .badge-demo {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    background: #ecfdf5;
    color: #059669;
    border: 1px solid #a7f3d0;
    padding: 6px 12px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    gap: 6px;

    &::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #10b981;
      display: inline-block;
      animation: pulse 2s infinite;
    }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.8); }
  }
`;

export const PaymentMethodTabs = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 28px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;

export const TabButton = styled.button`
  background: ${({ active }) => (active ? '#0f172a' : '#f8fafc')};
  color: ${({ active }) => (active ? '#ffffff' : '#334155')};
  border: 1.5px solid ${({ active }) => (active ? '#0f172a' : '#e2e8f0')};
  border-radius: 12px;
  padding: 12px 14px;
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  span.icon {
    font-size: 16px;
  }

  &:hover {
    border-color: #0f172a;
    ${({ active }) => !active && 'background: #f1f5f9;'}
  }
`;

export const CardPreview = styled.div`
  width: 100%;
  max-width: 340px;
  min-height: 190px;
  margin: 0 auto 28px;
  border-radius: 18px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #334155 100%);
  color: #ffffff;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.2);
  position: relative;
  overflow: hidden;
  box-sizing: border-box;

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .chip {
      width: 40px;
      height: 28px;
      background: linear-gradient(135deg, #fef08a 0%, #ca8a04 100%);
      border-radius: 6px;
      border: 1px solid rgba(0, 0, 0, 0.15);
    }

    .brand {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: 2px;
      font-style: italic;
    }
  }

  .card-number {
    font-family: 'Fira Code', monospace;
    font-size: 16px;
    letter-spacing: 2.5px;
    word-spacing: 4px;
    margin: 14px 0 0;

    @media (max-width: 380px) {
      font-size: 14px;
      letter-spacing: 1.5px;
    }
  }

  .card-bottom {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;

    .holder-info, .expiry-info {
      span.label {
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        color: #94a3b8;
        display: block;
        margin-bottom: 2px;
      }
      span.val {
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 1px;
        text-transform: uppercase;
      }
    }
  }
`;

export const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  width: 100%;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
    gap: 0;
  }
`;

export const SecurityBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
  font-size: 12px;
  color: #64748b;
  text-align: center;

  svg, span.lock {
    color: #10b981;
    font-weight: bold;
  }
`;

export const PayButton = styled(BaseButton)`
  width: 100%;
  height: 52px;
  font-size: 15px;
  margin-top: 10px;
  background: linear-gradient(135deg, #059669 0%, #10b981 100%);
  border: none;
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);

  &:hover {
    background: linear-gradient(135deg, #047857 0%, #059669 100%);
    box-shadow: 0 12px 28px rgba(16, 185, 129, 0.4);
  }

  &:disabled {
    background: #94a3b8;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }
`;

export const SuccessOverlay = styled.div`
  text-align: center;
  padding: 40px 16px;
  animation: fadeIn 0.4s ease;

  .checkmark {
    width: 68px;
    height: 68px;
    border-radius: 50%;
    background: #ecfdf5;
    color: #059669;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 34px;
    margin: 0 auto 20px;
    border: 2px solid #a7f3d0;
  }

  h4 {
    font-family: var(--font-serif);
    font-size: 26px;
    margin: 0 0 10px;
    color: #0f172a;
  }

  p {
    color: #64748b;
    font-size: 14px;
    max-width: 440px;
    margin: 0 auto 20px;
    line-height: 1.5;
  }

  .redirect-notice {
    font-size: 13px;
    color: #059669;
    font-weight: 600;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .order-id {
    display: inline-block;
    padding: 6px 16px;
    background: #f1f5f9;
    border-radius: 999px;
    font-family: monospace;
    font-size: 13px;
    color: #334155;
    margin-bottom: 24px;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.96); }
    to { opacity: 1; transform: scale(1); }
  }
`;
