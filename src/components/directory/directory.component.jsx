import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../../contexts/cart.context';
import { WishlistContext } from '../../contexts/wishlist.context';
const brandLogo = '/lotus-logo.svg';

import {
  LotusButton,
  OutlineLotusButton,
  HeroContainer,
  HeroBackdropGlow,
  HeroGrid,
  HeroLeft,
  TrustRow,
  HeroRight,
  EmblemStorySection,
  EmblemContainer,
  EmblemVisualBox,
  EmblemStoryText,
  WeaveSection,
  SectionHeaderCenter,
  WeaveGrid,
  WeaveTile,
  ProductsSection,
  ProductsRow,
  ProductCardBox,
  BridalSection,
  BridalGrid,
  ConciergeSection,
  ServicesGrid,
  ServiceCard,
  ConciergeBanner,
  FooterContainer,
  FooterNewsletterRow,
  FooterColumnsGrid,
  FooterBottomBrand,
  MobileStickyBottomBar,
} from './directory.styles';

const FEATURED_SAREES = [
  {
    id: 'saree-1',
    name: 'Maharani Pink Kashi Brocade',
    weave: 'Banarasi Katan Silk',
    price: '₹ 48,500',
    rawPrice: 48500,
    limitedCount: '8 Pieces',
    fabricNote: 'Pure mulberry silk warp with hand-spun pink and gold electroplated zari.',
    imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85',
  },
  {
    id: 'saree-2',
    name: 'Lotus Bloom Korvai Temple',
    weave: 'Kanjeevaram Silk',
    price: '₹ 56,000',
    rawPrice: 56000,
    limitedCount: '6 Pieces',
    fabricNote: 'Heavy 3-ply silk, interlocking body and genuine gold petni temple border.',
    imageUrl: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=900&q=85',
  },
  {
    id: 'saree-3',
    name: 'Royal Magenta Crepe Heritage',
    weave: 'Mysore Pure Silk',
    price: '₹ 24,000',
    rawPrice: 24000,
    limitedCount: '12 Pieces',
    fabricNote: 'Featherlight 100% natural silk with delicate Kasuti gold embroidery.',
    imageUrl: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&q=85',
  },
  {
    id: 'saree-4',
    name: 'Auspicious Vivaha Red & Gold',
    weave: 'Bridal Katan Brocade',
    price: '₹ 92,000',
    rawPrice: 92000,
    limitedCount: '3 Pieces',
    fabricNote: 'Heirloom bridal brocade with Kadwa floral jaal & ceremonial pallu.',
    imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85',
  },
];

const Directory = () => {
  const { addItemToCart, cartCount, setIsCartOpen } = useContext(CartContext);
  const { toggleWishlistItem, isWishlisted } = useContext(WishlistContext);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();

  const handleAddProduct = (prod) => {
    addItemToCart({
      id: prod.id,
      name: prod.name,
      price: prod.rawPrice,
      imageUrl: prod.imageUrl,
    });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <>
      {/* ────────────────────────────────────────────────
          1. HERO SECTION (Light, Luxury Ivory & Lotus Glow)
          ──────────────────────────────────────────────── */}
      <HeroContainer>
        <HeroBackdropGlow>
          <div className="glow-lotus" />
          <div className="glow-gold" />
        </HeroBackdropGlow>

        <HeroGrid>
          {/* Left Hero Content */}
          <HeroLeft>
            <div className="lotus-pill">
              <img src={brandLogo} alt="Lotus Insignia" className="mini-lotus" />
              <span className="pill-text">Shri Mahalakshmi Silks &bull; Season 2026</span>
            </div>

            <h1 className="headline">
              Tradition Woven <br />
              <em>With Pure Elegance.</em>
            </h1>

            <p className="promise">
              Inspired by the sacred lotus of Goddess Mahalakshmi &mdash; every saree is handwoven by master
              generational artisans using pure mulberry silk and authentic zari for life’s most auspicious ceremonies.
            </p>

            <div className="cta-group">
              <LotusButton onClick={() => navigate('/sarees')}>
                Explore Collections &rarr;
              </LotusButton>
              <OutlineLotusButton onClick={() => navigate('/auth')}>
                Book Video Styling
              </OutlineLotusButton>
            </div>

            {/* Trust row */}
            <TrustRow>
              <div className="trust-item">
                <strong>🌸 100% Pure Silk</strong>
                Silk Mark certified authenticity
              </div>
              <div className="trust-item">
                <strong>🚚 Insured Delivery</strong>
                Free complimentary shipping in India
              </div>
              <div className="trust-item">
                <strong>✨ Private Concierge</strong>
                Live video styling consultations
              </div>
            </TrustRow>
          </HeroLeft>

          {/* Right Hero Visual with Arch Frame */}
          <HeroRight>
            <div className="arch-frame-box">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=85"
                alt="Shri Mahalakshmi Silks Ceremonial Bridal Saree"
                className="silk-drape"
              />
            </div>
            <div className="badge-floating">
              <img src={brandLogo} alt="Mahalakshmi Lotus Logo" />
              <div className="badge-info">
                <strong>Shri Mahalakshmi</strong>
                <span>The Sacred Lotus Seal</span>
              </div>
            </div>
          </HeroRight>
        </HeroGrid>
      </HeroContainer>

      {/* ────────────────────────────────────────────────
          2. THE SACRED LOTUS LOGO SHOWCASE
          ──────────────────────────────────────────────── */}
      <EmblemStorySection>
        <EmblemContainer>
          <EmblemVisualBox>
            <div className="halo-ring" />
            <div className="lotus-card">
              <img src={brandLogo} alt="The Sacred Lotus Logo of Shri Mahalakshmi Silks" />
            </div>
          </EmblemVisualBox>

          <EmblemStoryText>
            <span className="eyebrow">The Sacred Lotus Emblem</span>
            <h3>Rooted in Divinity, Blossoming in Handwoven Luxury</h3>
            <p>
              In our emblem, the blossoming lotus rests within an auspicious ring of purity,
              symbolising <strong>Goddess Mahalakshmi</strong> &mdash; the divine patron of prosperity,
              grace, and timeless radiance. When you drape a saree from Shri Mahalakshmi Silks, you wear
              a sacred blessing crafted across months of dedicated loom work.
            </p>

            <div className="story-points">
              <div className="point">
                <span className="icon">🪷</span>
                <div className="text">
                  <strong>Sacred Lotus Identity</strong>
                  <span>Inspired by the pink lotus seat of Mahalakshmi, representing auspicious beginnings.</span>
                </div>
              </div>
              <div className="point">
                <span className="icon">👑</span>
                <div className="text">
                  <strong>Pure Zari & Mulberry Silk</strong>
                  <span>Tested and verified for real silver, gold electroplating, and virgin natural silk fibers.</span>
                </div>
              </div>
            </div>
          </EmblemStoryText>
        </EmblemContainer>
      </EmblemStorySection>

      {/* ────────────────────────────────────────────────
          3. SHOP BY WEAVE (4 Rich Category Tiles)
          ──────────────────────────────────────────────── */}
      <WeaveSection>
        <SectionHeaderCenter>
          <span className="eyebrow">Curated Heritage</span>
          <h2 className="title">
            Discover Our <em>Celebrated Weaves</em>
          </h2>
          <p className="sub">
            From the ghats of Kashi to the sacred temple looms of Kanchipuram, explore regional textile treasures.
          </p>
        </SectionHeaderCenter>

        <WeaveGrid>
          {/* 1. Kanjeevaram */}
          <WeaveTile onClick={() => navigate('/sarees?weave=Kanjeevaram')}>
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85"
              alt="Kanjeevaram Silks"
              className="tile-bg-image"
            />
            <div className="tile-gradient" />
            <div className="tile-content">
              <span className="num-label">I &middot; Tamil Nadu</span>
              <h3 className="weave-title">Kanjeevaram</h3>
              <span className="shop-cta-line">Explore Weave &rarr;</span>
            </div>
          </WeaveTile>

          {/* 2. Banarasi */}
          <WeaveTile onClick={() => navigate('/sarees?weave=Banarasi')}>
            <img
              src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=900&q=85"
              alt="Banarasi Brocades"
              className="tile-bg-image"
            />
            <div className="tile-gradient" />
            <div className="tile-content">
              <span className="num-label">II &middot; Varanasi</span>
              <h3 className="weave-title">Banarasi</h3>
              <span className="shop-cta-line">Explore Weave &rarr;</span>
            </div>
          </WeaveTile>

          {/* 3. Mysore Silk */}
          <WeaveTile onClick={() => navigate('/sarees?weave=Mysore')}>
            <img
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900&q=85"
              alt="Mysore Pure Silks"
              className="tile-bg-image"
            />
            <div className="tile-gradient" />
            <div className="tile-content">
              <span className="num-label">III &middot; Karnataka</span>
              <h3 className="weave-title">Mysore Silk</h3>
              <span className="shop-cta-line">Explore Weave &rarr;</span>
            </div>
          </WeaveTile>

          {/* 4. Bridal Collection */}
          <WeaveTile onClick={() => navigate('/sarees?occasion=Wedding')}>
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85"
              alt="Bridal Saree Collection"
              className="tile-bg-image"
            />
            <div className="tile-gradient" />
            <div className="tile-content">
              <span className="num-label">IV &middot; Ceremonial</span>
              <h3 className="weave-title">Bridal Edit</h3>
              <span className="shop-cta-line">Explore Weave &rarr;</span>
            </div>
          </WeaveTile>
        </WeaveGrid>
      </WeaveSection>

      {/* ────────────────────────────────────────────────
          4. NEW ARRIVALS (Light, Crisp & Luxurious Cards)
          ──────────────────────────────────────────────── */}
      <ProductsSection>
        <SectionHeaderCenter>
          <span className="eyebrow">Fresh Loom Releases</span>
          <h2 className="title">
            Featured <em>Masterpieces</em>
          </h2>
          <p className="sub">
            Individually woven drapes with distinct temple borders, floral jaal, and exquisite zari motifs.
          </p>
        </SectionHeaderCenter>

        <ProductsRow>
          {FEATURED_SAREES.map((product) => {
            const isWish = isWishlisted(product.id);
            return (
              <ProductCardBox key={product.id} isWishlisted={isWish}>
                <div className="image-wrapper">
                  <span className="limited-tag">{product.limitedCount}</span>
                  <button
                    className="wishlist-btn"
                    onClick={() => toggleWishlistItem(product.id)}
                    aria-label="Toggle Wishlist"
                    aria-pressed={isWish}
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>
                  <img src={product.imageUrl} alt={product.name} loading="lazy" />
                </div>

                <div className="card-info">
                  <span className="weave-badge">{product.weave}</span>
                  <h4 className="name"><Link to={`/sarees/${product.id}`}>{product.name}</Link></h4>
                  <p className="fabric-note">{product.fabricNote}</p>
                  <span className="price">{product.price}</span>
                </div>

                <button
                  className="add-to-bag-btn"
                  onClick={() => handleAddProduct(product)}
                >
                  Add To Bag &bull; {product.price}
                </button>
              </ProductCardBox>
            );
          })}
        </ProductsRow>
      </ProductsSection>

      {/* ────────────────────────────────────────────────
          5. THE WEDDING & BRIDAL EDIT
          ──────────────────────────────────────────────── */}
      <BridalSection>
        <BridalGrid>
          {/* Visual Arch Frame */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '460px',
              height: '520px',
              margin: '0 auto',
              borderRadius: '200px 200px 20px 20px',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(224, 18, 125, 0.15)',
              border: '4px solid #FFFFFF',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1000&q=85"
              alt="Bridal Saree in Ceremonial Splendor"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Copy and CTA */}
          <div>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11.5px',
                fontWeight: '700',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--clr-lotus-pink)',
                display: 'block',
                marginBottom: '14px',
              }}
            >
              Ceremonial &bull; Wedding Couture
            </span>

            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(38px, 5vw, 64px)',
                fontWeight: '600',
                lineHeight: '1.1',
                color: 'var(--clr-text-primary)',
                marginBottom: '20px',
              }}
            >
              The Bridal Edit &bull; <br />
              <em className="lotus-gradient-text" style={{ fontStyle: 'italic' }}>
                Woven For Eternity.
              </em>
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '15.5px',
                color: 'var(--clr-text-secondary)',
                lineHeight: '1.75',
                maxWidth: '520px',
                marginBottom: '36px',
              }}
            >
              For the bride and her wedding celebrations: explore handcrafted pure katan silks,
              heavy zari pallus, and rich bridal pinks, auspicious crimsons, and temple golds designed
              to become your family&rsquo;s most treasured heirloom.
            </p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <LotusButton onClick={() => navigate('/sarees?occasion=Wedding')}>
                Shop Bridal Sarees
              </LotusButton>
              <OutlineLotusButton onClick={() => navigate('/auth')}>
                Private Bridal Salon
              </OutlineLotusButton>
            </div>
          </div>
        </BridalGrid>
      </BridalSection>

      {/* ────────────────────────────────────────────────
          6. CONCIERGE & SERVICES
          ──────────────────────────────────────────────── */}
      <ConciergeSection>
        <ServicesGrid>
          <ServiceCard>
            <span className="icon">🪡</span>
            <h4 className="service-title">Bespoke Blouse Tailoring</h4>
            <p className="service-desc">
              Customized necklines, maggam work, and zari piping stitched to your personal measurements.
            </p>
          </ServiceCard>

          <ServiceCard>
            <span className="icon">📹</span>
            <h4 className="service-title">Virtual Video Shopping</h4>
            <p className="service-desc">
              Connect via one-on-one live video call with our curators in Chennai &amp; Varanasi to see true drape colours.
            </p>
          </ServiceCard>

          <ServiceCard>
            <span className="icon">🛡️</span>
            <h4 className="service-title">100% Silk Mark Certified</h4>
            <p className="service-desc">
              Every saree arrives with genuine government-approved Silk Mark tags guaranteeing natural silk purity.
            </p>
          </ServiceCard>

          <ServiceCard>
            <span className="icon">🎁</span>
            <h4 className="service-title">Heirloom Gift Packaging</h4>
            <p className="service-desc">
              Delivered in ceremonial satin-lined boxes with breathable cotton storage pouches for lifetime preservation.
            </p>
          </ServiceCard>
        </ServicesGrid>

        {/* Full-width Concierge Banner */}
        <ConciergeBanner>
          <div className="banner-text">
            <h4>Need Help Choosing The Perfect Saree?</h4>
            <p>Our expert silk advisors are available on WhatsApp to assist with colours, fabric, and occasions.</p>
          </div>
          <div className="banner-actions">
            <button className="btn-white" onClick={() => navigate('/auth')}>
              Book A Free Video Call
            </button>
            <button
              className="btn-outline-white"
              onClick={() => window.open('https://wa.me/', '_blank')}
            >
              WhatsApp Concierge
            </button>
          </div>
        </ConciergeBanner>
      </ConciergeSection>

      {/* ────────────────────────────────────────────────
          7. FOOTER
          ──────────────────────────────────────────────── */}
      <FooterContainer>
        <FooterNewsletterRow>
          <div className="headline-group">
            <h3>
              Join the <em>Mahalakshmi Circle.</em>
            </h3>
            <p>Receive exclusive invitations to new loom drops, festival edits, and private bridal showings.</p>
          </div>

          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for private access"
            />
            <button type="submit">
              {subscribed ? 'Subscribed' : 'Join Circle'}
            </button>
          </form>
        </FooterNewsletterRow>

        <FooterColumnsGrid>
          <div className="col">
            <h5>Collections</h5>
            <ul>
              <li><a href="/shop/kanjivaram">Kanjeevaram Silk Sarees</a></li>
              <li><a href="/shop/banarasi">Banarasi Brocades</a></li>
              <li><a href="/shop/mysore silk">Mysore Pure Silk</a></li>
              <li><a href="/shop/bridal">Bridal Vivaha Collection</a></li>
              <li><a href="/shop/patola">Patan Patola Silks</a></li>
            </ul>
          </div>

          <div className="col">
            <h5>Our Maison</h5>
            <ul>
              <li><a href="/auth">The Sacred Lotus Story</a></li>
              <li><a href="/auth">Generational Master Weavers</a></li>
              <li><a href="/auth">Silk Mark Verification</a></li>
              <li><a href="/auth">Sustainable Weaving Practices</a></li>
            </ul>
          </div>

          <div className="col">
            <h5>Concierge</h5>
            <ul>
              <li><a href="/auth">Book Live Video Shopping</a></li>
              <li><a href="/auth">Bespoke Tailoring Request</a></li>
              <li><a href="/checkout">Insured Shipping &amp; Delivery</a></li>
              <li><a href="/checkout">Returns &amp; Exchanges</a></li>
            </ul>
          </div>

          <div className="col">
            <h5>Care &amp; Guidance</h5>
            <ul>
              <li><a href="/auth">Pure Silk Saree Care Guide</a></li>
              <li><a href="/auth">Zari Preservation Tips</a></li>
              <li><a href="/auth">Terms &amp; Conditions</a></li>
              <li><a href="/auth">Privacy Policy</a></li>
            </ul>
          </div>
        </FooterColumnsGrid>

        <FooterBottomBrand>
          <div className="footer-emblem">
            <img src={brandLogo} alt="Lotus Logo" />
          </div>
          <div className="big-word">Shri Mahalakshmi Silks</div>
          <div className="copyright">
            &copy; 2026 Shri Mahalakshmi Silks. Tradition Woven with Elegance. All rights reserved.
          </div>
        </FooterBottomBrand>
      </FooterContainer>

      {/* Mobile Sticky Bottom Bar */}
      <MobileStickyBottomBar>
        <button className="sticky-bag-btn" onClick={() => setIsCartOpen(true)}>
          Shopping Bag ({cartCount})
        </button>
        <button
          className="sticky-wa-btn"
          onClick={() => window.open('https://wa.me/', '_blank')}
          aria-label="WhatsApp Concierge"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.59 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.07 16.31C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z" />
          </svg>
        </button>
      </MobileStickyBottomBar>
    </>
  );
};

export default Directory;
