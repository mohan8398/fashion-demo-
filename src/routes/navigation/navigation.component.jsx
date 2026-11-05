import { Fragment, useContext, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import CartIcon from '../../components/cart-icon/cart-icon.component';
import CartDropdown from '../../components/cart-dropdown/cart-dropdown.component';

import { UserContext } from '../../contexts/user.context';
import { CartContext } from '../../contexts/cart.context';

import { ReactComponent as CrwnLogo } from '../../assets/crown.svg';

import {
  NavigationContainer,
  NavLinks,
  NavLink,
  LogoContainer,
  BrandTitle,
  ContentContainer,
} from './navigation.styles';

const Navigation = () => {
  const { currentUser, signOutUser } = useContext(UserContext);
  const { isCartOpen, setIsCartOpen } = useContext(CartContext);
  const location = useLocation();

  // Close cart dropdown whenever location changes (especially on checkout / payment pages)
  useEffect(() => {
    setIsCartOpen(false);
  }, [location.pathname, setIsCartOpen]);

  // Check if current route is checkout or payment
  const isCheckoutOrPayment =
    location.pathname === '/checkout' || location.pathname === '/payment';

  return (
    <Fragment>
      <NavigationContainer>
        <LogoContainer to='/'>
          <CrwnLogo className='logo' />
          <BrandTitle>
            CRWN <span>STUDIO</span>
          </BrandTitle>
        </LogoContainer>
        <NavLinks>
          <NavLink to='/shop'>COLLECTION</NavLink>

          {currentUser ? (
            <NavLink as='span' onClick={signOutUser}>
              SIGN OUT
            </NavLink>
          ) : (
            <NavLink to='/auth'>ACCOUNT</NavLink>
          )}

          {/* Do not show cart dropdown toggle when on checkout or payment */}
          {!isCheckoutOrPayment && <CartIcon />}
        </NavLinks>

        {!isCheckoutOrPayment && isCartOpen && <CartDropdown />}
      </NavigationContainer>
      <ContentContainer>
        <Outlet />
      </ContentContainer>
    </Fragment>
  );
};

export default Navigation;
