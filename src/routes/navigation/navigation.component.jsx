import { useState, useContext, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import CartDropdown from '../../components/cart-dropdown/cart-dropdown.component';
import { CartContext } from '../../contexts/cart.context';
const brandLogo = '/lotus-logo.svg';

import {
  NavWrapper,
  AnnouncementStrip,
  HeaderMain,
  LeftNav,
  NavItem,
  CenterBrand,
  RightActions,
  ActionButton,
  HamburgerButton,
  MobileDrawer,
} from './navigation.styles';

const Navigation = () => {
  const { cartCount, isCartOpen, setIsCartOpen } = useContext(CartContext);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsCartOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, setIsCartOpen]);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <NavWrapper>
        {/* Compact Announcement Strip */}
        <AnnouncementStrip isVisible={showAnnouncement}>
          <span className="text">
            🌸 Free Insured Shipping Across India &middot; Free Video Styling
          </span>
          <button
            className="close-btn"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
          >
            &times;
          </button>
        </AnnouncementStrip>

        {/* Main Header Bar */}
        <HeaderMain>
          {/* Mobile hamburger menu */}
          <HamburgerButton
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </HamburgerButton>

          {/* Desktop Left navigation */}
          <LeftNav>
            <NavItem to="/shop">Sarees</NavItem>
            <NavItem to="/shop/kanjivaram">Kanjeevaram</NavItem>
            <NavItem to="/shop/banarasi">Banarasi</NavItem>
            <NavItem to="/shop/bridal">Bridal</NavItem>
            <NavItem to="/auth">Atelier</NavItem>
          </LeftNav>

          {/* Centered Brand Logo */}
          <CenterBrand to="/">
            <div className="logo-box">
              <img src={brandLogo} alt="Shri Mahalakshmi Silks Lotus Logo" />
            </div>
            <div className="brand-text-col">
              <span className="brand-wordmark">Shri Mahalakshmi</span>
              <span className="brand-subtitle">Silks &bull; Since Tradition</span>
            </div>
          </CenterBrand>

          {/* Right Action Icons */}
          <RightActions>
            <ActionButton onClick={() => navigate('/shop')} aria-label="Search collection">
              <svg viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" strokeWidth="1.8" />
                <path d="M21 21l-4.35-4.35" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="label-text">Search</span>
            </ActionButton>

            <ActionButton onClick={() => navigate('/auth')} aria-label="User Account">
              <svg viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeWidth="1.8" />
                <circle cx="12" cy="7" r="4" strokeWidth="1.8" />
              </svg>
              <span className="label-text">Account</span>
            </ActionButton>

            <ActionButton onClick={toggleCart} aria-label={`Bag containing ${cartCount} sarees`}>
              <svg viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" strokeWidth="1.8" />
                <line x1="3" y1="6" x2="21" y2="6" strokeWidth="1.8" />
                <path d="M16 10a4 4 0 0 1-8 0" strokeWidth="1.8" />
              </svg>
              <span className="label-text">Bag</span>
              {cartCount > 0 && <span className="count-badge">{cartCount}</span>}
            </ActionButton>
          </RightActions>
        </HeaderMain>

        {/* Mobile menu dropdown */}
        <MobileDrawer isOpen={mobileMenuOpen}>
          <NavItem to="/shop">All Sarees</NavItem>
          <NavItem to="/shop/kanjivaram">Kanjeevaram Silks</NavItem>
          <NavItem to="/shop/banarasi">Banarasi Collection</NavItem>
          <NavItem to="/shop/bridal">Bridal Sarees</NavItem>
          <NavItem to="/shop/mysore silk">Mysore Silks</NavItem>
          <NavItem to="/auth">Atelier &amp; Story</NavItem>
        </MobileDrawer>
      </NavWrapper>

      {/* Cart sidebar */}
      {isCartOpen && <CartDropdown />}

      <main id="main-content">
        <Outlet />
      </main>
    </>
  );
};

export default Navigation;
