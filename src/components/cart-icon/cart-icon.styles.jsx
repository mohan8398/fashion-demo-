import styled from 'styled-components';
import { BaseButton, GoogleSignInButton, InvertedButton } from '../button/button.styles';

export const CartIconContainer = styled.div`
  width: 44px;
  height: 44px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  background: #f1f5f9;
  transition: all 0.2s ease;

  svg {
    width: 20px;
    height: 20px;
    color: #0f172a;
  }

  &:hover {
    background: #e2e8f0;
    transform: scale(1.05);
  }
`;

export const ItemCount = styled.span`
  position: absolute;
  top: 6px;
  right: 6px;
  background: #0f172a;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #ffffff;
`;
