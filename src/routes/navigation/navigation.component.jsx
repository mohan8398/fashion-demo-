import { useContext, useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import CartDropdown from '../../components/cart-dropdown/cart-dropdown.component';
import { CartContext } from '../../contexts/cart.context';
import { WishlistContext } from '../../contexts/wishlist.context';
import './navigation.styles.scss';

const brandLogo = '/lotus-logo.svg';

const weaveLinks = ['Banarasi', 'Kanjeevaram', 'Chanderi', 'Patola'];
const occasionLinks = ['Wedding', 'Festive', 'Evening', 'Gifting'];
const fabricLinks = ['Pure silk', 'Silk cotton', 'Tissue'];

const Navigation = () => {
  const { cartCount, isCartOpen, setIsCartOpen } = useContext(CartContext);
  const { wishlistItems } = useContext(WishlistContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsCartOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, setIsCartOpen]);

  const submitSearch = (event) => {
    event.preventDefault();
    navigate(`/sarees${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ''}`);
  };

  const categoryHref = (category) =>
    category === 'Bridal' ? '/sarees?occasion=Wedding' : '/sarees';

  const renderMegaLinks = (items, key) => items.map((item) => (
    <Link key={item} to={`/sarees?${key}=${encodeURIComponent(item)}`}>{item}</Link>
  ));

  return (
    <>
      <a href="#main-content" className="skip-to-content">Skip to main content</a>
      <header className="site-header">
        <div className="site-header__main">
          <button
            className="site-header__menu-button"
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span aria-hidden="true">{mobileMenuOpen ? '×' : '☰'}</span>
          </button>
          <Link className="site-header__brand" to="/" aria-label="Shri Mahalakshmi Silks home">
            <img src={brandLogo} alt="" />
            <span><strong>Shri Mahalakshmi</strong><small>Silks · Since Tradition</small></span>
          </Link>
          <form className="site-search" role="search" onSubmit={submitSearch}>
            <label className="sr-only" htmlFor="site-search-input">Search sarees by weave, colour or occasion</label>
            <input
              id="site-search-input"
              type="search"
              placeholder="Search for weave, colour or occasion"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button type="submit" aria-label="Search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /></svg>
            </button>
          </form>
          <div className="site-header__actions">
            <Link to="/auth" aria-label="Account">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
              <span>Account</span>
            </Link>
            <Link to="/sarees" aria-label={`Wishlist (${wishlistItems.length})`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" /></svg>
              <span>Wishlist ({wishlistItems.length})</span><b className="mobile-count">{wishlistItems.length}</b>
            </Link>
            <button type="button" onClick={() => setIsCartOpen((open) => !open)} aria-label={`Bag (${cartCount})`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
              <span>Bag ({cartCount})</span><b className="mobile-count">{cartCount}</b>
            </button>
          </div>
        </div>

        <nav className="site-nav" aria-label="Main navigation">
          <div className="site-nav__items">
            <div className="site-nav__mega">
              <Link to="/sarees" aria-haspopup="true">Sarees</Link>
              <div className="mega-menu">
                <section><h2>By weave</h2>{renderMegaLinks(weaveLinks, 'weave')}</section>
                <section><h2>By occasion</h2>{renderMegaLinks(occasionLinks, 'occasion')}</section>
                <section><h2>By fabric</h2>{renderMegaLinks(fabricLinks, 'fabric')}</section>
              </div>
            </div>
            <Link to="/sarees?sort=new">New Arrivals</Link>
            <Link to={categoryHref('Bridal')}>Bridal</Link>
            <Link to="/sarees">Blouses</Link>
            <Link to="/sarees?occasion=Gifting">Gifting</Link>
            <Link to="/auth">Atelier</Link>
          </div>
        </nav>
        {location.pathname === '/' && (
          <div className="home-quick-links" aria-label="Quick categories">
            <span>Explore</span>
            <Link to="/sarees?weave=Banarasi">Banarasi</Link>
            <Link to="/sarees?weave=Kanjeevaram">Kanjeevaram</Link>
            <Link to="/sarees?occasion=Wedding">Wedding</Link>
            <Link to="/sarees?occasion=Festive">Festive</Link>
            <Link to="/sarees">View all sarees</Link>
          </div>
        )}
        {mobileMenuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <Link to="/sarees">Sarees</Link><Link to="/sarees?sort=new">New Arrivals</Link>
            <Link to="/sarees?occasion=Wedding">Bridal</Link><Link to="/sarees">Blouses</Link>
            <Link to="/sarees?occasion=Gifting">Gifting</Link><Link to="/auth">Atelier</Link>
            <div>{renderMegaLinks(weaveLinks, 'weave')}</div>
          </nav>
        )}
      </header>
      {isCartOpen && <CartDropdown />}
      <main id="main-content"><Outlet /></main>
    </>
  );
};

export default Navigation;
