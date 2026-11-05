import styled from 'styled-components';
import { BaseButton, GoogleSignInButton, InvertedButton } from '../button/button.styles';

export const CartDropdownContainer = styled.div`
  position: absolute;
  width: 340px;
  max-height: 440px;
  display: flex;
  flex-direction: column;
  padding: 24px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.16);
  border: 1px solid rgba(226, 232, 240, 0.9);
  top: 85px;
  right: 40px;
  z-index: 150;
  animation: slideDown 0.25s cubic-bezier(0.16, 1, 0.3, 1);

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-8px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  ${BaseButton},
  ${GoogleSignInButton},
  ${InvertedButton} {
    margin-top: 18px;
    width: 100%;
  }

  @media (max-width: 640px) {
    right: 16px;
    width: calc(100vw - 32px);
    max-width: 340px;
  }
`;

export const EmptyMessage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 0;
  color: #94a3b8;
  font-size: 15px;
  font-weight: 500;
  text-align: center;

  &::before {
    content: '🛍️';
    font-size: 32px;
    margin-bottom: 12px;
  }
`;

export const CartItems = styled.div`
  max-height: 260px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  gap: 12px;
  padding-right: 4px;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
  }
`;
