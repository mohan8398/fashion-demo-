import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const NavWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 500;
  width: 100%;
  max-width: 100vw;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(224, 18, 125, 0.12);
  box-shadow: 0 2px 14px rgba(224, 18, 125, 0.05);
  box-sizing: border-box;
  overflow-x: clip;
`;

export const AnnouncementStrip = styled.div`
  width: 100%;
  background: linear-gradient(90deg, #BA0C65 0%, #E0127D 50%, #F8459E 100%);
  color: #FFFFFF;
  padding: 6px 12px;
  display: ${({ isVisible }) => (isVisible ? 'flex' : 'none')};
  align-items: center;
  justify-content: center;
  position: relative;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-sizing: border-box;

  .text {
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: calc(100% - 28px);
  }

  .close-btn {
    position: absolute;
    right: 8px;
    background: none;
    border: none;
    color: #FFFFFF;
    cursor: pointer;
    font-size: 16px;
    line-height: 1;
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.9;
  }

  @media (max-width: 600px) {
    font-size: 9.5px;
    padding: 5px 24px 5px 8px;
  }
`;

export const HeaderMain = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 36px;
  height: 76px;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  gap: 16px;
  position: relative;

  @media (max-width: 1024px) {
    padding: 0 16px;
    height: 66px;
  }

  @media (max-width: 600px) {
    padding: 0 8px;
    height: 58px;
    gap: 4px;
  }
`;

export const LeftNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 22px;
  flex: 1 1 0;
  min-width: 0;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const NavItem = styled(Link)`
  position: relative;
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--clr-text-primary);
  padding: 6px 0;
  transition: color var(--trans-fast);
  white-space: nowrap;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0%;
    height: 2px;
    background: var(--clr-lotus-pink);
    border-radius: 2px;
    transition: width var(--trans-fast);
  }

  &:hover {
    color: var(--clr-lotus-pink);
    &::after {
      width: 100%;
    }
  }
`;

export const CenterBrand = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-decoration: none;
  min-width: 0;
  flex: 0 0 auto;

  /* Perfect optical dead-center in desktop/web view */
  @media (min-width: 901px) {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
  }

  .logo-box {
    width: 44px;
    height: 44px;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    flex-shrink: 0;
    filter: drop-shadow(0 2px 8px rgba(224, 18, 125, 0.22));

    img {
      width: 100%;
      height: 100%;
      aspect-ratio: 1 / 1;
      object-fit: contain;
      display: block;
    }
  }

  .brand-text-col {
    display: flex;
    flex-direction: column;
    text-align: left;
    line-height: 1.1;
    min-width: 0;
    flex-shrink: 0;
  }

  .brand-wordmark {
    font-family: var(--font-serif);
    font-size: 21px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: var(--clr-text-primary);
    white-space: nowrap;
  }

  .brand-subtitle {
    font-family: var(--font-sans);
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: var(--clr-lotus-pink);
    white-space: nowrap;
  }

  @media (max-width: 900px) {
    flex: 1 1 auto;
    justify-content: flex-start;
    overflow: hidden;

    .brand-text-col {
      overflow: hidden;
    }
    .brand-wordmark {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .brand-subtitle {
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  @media (max-width: 600px) {
    gap: 8px;
    .logo-box {
      width: 36px;
      height: 36px;
    }
    .brand-wordmark {
      font-size: 14px;
      letter-spacing: 0.2px;
    }
    .brand-subtitle {
      font-size: 7.5px;
      letter-spacing: 0.6px;
    }
  }

  @media (max-width: 360px) {
    .logo-box {
      width: 32px;
      height: 32px;
    }
    .brand-wordmark {
      font-size: 12.5px;
    }
    .brand-subtitle {
      display: none;
    }
  }
`;

export const RightActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  flex: 1 1 0;
  min-width: 0;

  @media (max-width: 900px) {
    flex: 0 0 auto;
    gap: 0px;
    margin-left: auto;
  }
`;

export const ActionButton = styled.button`
  background: none;
  border: none;
  color: var(--clr-text-secondary);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 6px 8px;
  min-height: 40px;
  min-width: 36px;
  justify-content: center;
  border-radius: var(--radius-sm);
  transition: all var(--trans-fast);
  position: relative;
  flex-shrink: 0;

  svg {
    width: 19px;
    height: 19px;
    stroke: currentColor;
    fill: none;
    flex-shrink: 0;
  }

  &:hover {
    color: var(--clr-lotus-pink);
    background: var(--clr-lotus-soft);
  }

  span.label-text {
    @media (max-width: 900px) {
      display: none; /* Hide labels on mobile/tablet to never overflow */
    }
  }

  span.count-badge {
    background: var(--clr-lotus-pink);
    color: #FFFFFF;
    font-size: 9.5px;
    font-weight: 700;
    min-width: 17px;
    height: 17px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 3px;
    margin-left: 2px;

    @media (max-width: 900px) {
      position: absolute;
      top: 2px;
      right: 0px;
      margin-left: 0;
      border: 1.5px solid #FFFFFF;
    }
  }

  @media (max-width: 600px) {
    padding: 4px;
    min-height: 36px;
    min-width: 30px;

    svg {
      width: 17px;
      height: 17px;
    }
  }
`;

export const HamburgerButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: var(--clr-lotus-pink);
  cursor: pointer;
  padding: 6px;
  min-height: 38px;
  min-width: 38px;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  @media (max-width: 900px) {
    display: flex;
  }
`;

export const MobileDrawer = styled.div`
  display: ${({ isOpen }) => (isOpen ? 'flex' : 'none')};
  flex-direction: column;
  background: #FFFFFF;
  border-bottom: 1px solid rgba(224, 18, 125, 0.15);
  padding: 14px 18px;
  gap: 8px;
  box-shadow: 0 8px 24px rgba(224, 18, 125, 0.08);

  ${NavItem} {
    font-size: 13.5px;
    padding: 8px 0;
    border-bottom: 1px solid rgba(224, 18, 125, 0.08);

    &:last-child {
      border-bottom: none;
    }
  }

  @media (min-width: 901px) {
    display: none;
  }
`;
