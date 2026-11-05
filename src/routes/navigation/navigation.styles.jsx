import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const NavigationContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(226, 232, 240, 0.7);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
  margin-bottom: 30px;
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    padding: 0 20px;
    height: 70px;
  }
`;

export const LogoContainer = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  group-hover: opacity;
  padding: 5px 0;

  .logo {
    width: 38px;
    height: 38px;
    transition: transform 0.3s ease;
  }

  &:hover .logo {
    transform: scale(1.08) rotate(-4deg);
  }
`;

export const BrandTitle = styled.span`
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #0f172a;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 6px;

  span {
    font-size: 11px;
    font-family: var(--font-sans);
    font-weight: 600;
    letter-spacing: 3px;
    color: #64748b;
    border: 1px solid #e2e8f0;
    padding: 2px 7px;
    border-radius: 999px;
    background: #f8fafc;
  }

  @media (max-width: 640px) {
    display: none;
  }
`;

export const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const NavLink = styled(Link)`
  position: relative;
  padding: 8px 18px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #334155;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: #0f172a;
    background: #f1f5f9;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 4px;
    left: 18px;
    right: 18px;
    height: 2px;
    background: #0f172a;
    border-radius: 2px;
    transform: scaleX(0);
    transition: transform 0.25s ease;
  }

  &:hover::after {
    transform: scaleX(1);
  }

  @media (max-width: 640px) {
    padding: 8px 12px;
    font-size: 13px;
  }
`;

export const ContentContainer = styled.main`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px 60px;

  @media (max-width: 768px) {
    padding: 0 20px 40px;
  }
`;
