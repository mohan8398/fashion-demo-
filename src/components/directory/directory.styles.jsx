import styled from 'styled-components';

/* Reusable Compact Buttons */
export const LotusButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--gradient-lotus);
  color: #FFFFFF;
  border: none;
  font-family: var(--font-sans);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 14px 28px;
  border-radius: var(--radius-full);
  min-height: 46px;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(224, 18, 125, 0.28);
  transition: all var(--trans-fast);
  white-space: nowrap;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(224, 18, 125, 0.38);
    filter: brightness(1.06);
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 13px 20px;
    font-size: 12px;
    min-height: 44px;
  }
`;

export const OutlineLotusButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #FFFFFF;
  color: var(--clr-lotus-pink);
  border: 1.5px solid var(--clr-lotus-pink);
  font-family: var(--font-sans);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 14px 28px;
  border-radius: var(--radius-full);
  min-height: 46px;
  cursor: pointer;
  transition: all var(--trans-fast);
  white-space: nowrap;

  &:hover {
    background: var(--clr-lotus-soft);
    transform: translateY(-2px);
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 13px 20px;
    font-size: 12px;
    min-height: 44px;
  }
`;

/* ── 1. HERO SECTION (Compact on Phones & Tablets) ── */
export const HeroContainer = styled.section`
  position: relative;
  background: linear-gradient(135deg, #FFF9FB 0%, #FFF2F7 50%, #FAF4E8 100%);
  overflow: hidden;
  border-bottom: 1px solid rgba(224, 18, 125, 0.12);
`;

export const HeroBackdropGlow = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;

  .glow-lotus {
    position: absolute;
    top: -10%;
    right: 10%;
    width: 480px;
    height: 480px;
    background: radial-gradient(circle, rgba(248, 69, 158, 0.16) 0%, transparent 68%);
    filter: blur(40px);
  }

  .glow-gold {
    position: absolute;
    bottom: -10%;
    left: 5%;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(223, 181, 90, 0.18) 0%, transparent 65%);
    filter: blur(40px);
  }
`;

export const HeroGrid = styled.div`
  max-width: 1360px;
  margin: 0 auto;
  padding: 60px 36px 70px;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 48px;
  align-items: center;
  position: relative;
  z-index: 2;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    padding: 30px 16px 40px;
    gap: 28px;
  }
`;

export const HeroLeft = styled.div`
  display: flex;
  flex-direction: column;

  @media (max-width: 900px) {
    text-align: center;
    align-items: center;
  }

  .lotus-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #FFFFFF;
    border: 1px solid rgba(224, 18, 125, 0.25);
    padding: 5px 14px 5px 6px;
    border-radius: var(--radius-full);
    width: fit-content;
    margin-bottom: 16px;
    box-shadow: 0 3px 10px rgba(224, 18, 125, 0.06);

    img.mini-lotus {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      object-fit: cover;
    }

    span.pill-text {
      font-family: var(--font-sans);
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--clr-lotus-deep);
    }
  }

  .headline {
    font-family: var(--font-serif);
    font-size: clamp(30px, 4.8vw, 68px);
    font-weight: 600;
    line-height: 1.12;
    letter-spacing: -0.01em;
    color: var(--clr-text-primary);
    margin-bottom: 14px;

    em {
      font-style: italic;
      background: var(--gradient-lotus);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      display: inline-block;
    }
  }

  .promise {
    font-family: var(--font-sans);
    font-size: 14px;
    font-weight: 400;
    line-height: 1.6;
    color: var(--clr-text-secondary);
    max-width: 500px;
    margin-bottom: 24px;

    @media (max-width: 600px) {
      font-size: 13px;
      margin-bottom: 20px;
    }
  }

  .cta-group {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 30px;

    @media (max-width: 600px) {
      flex-direction: column;
      width: 100%;
      gap: 10px;
      margin-bottom: 24px;
    }
  }
`;

export const TrustRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  padding-top: 18px;
  border-top: 1px solid rgba(224, 18, 125, 0.15);
  width: 100%;

  .trust-item {
    font-family: var(--font-sans);
    font-size: 11.5px;
    color: var(--clr-text-secondary);
    line-height: 1.4;

    strong {
      display: block;
      color: var(--clr-lotus-deep);
      font-weight: 700;
      font-size: 12px;
      margin-bottom: 2px;
      display: flex;
      align-items: center;
      gap: 4px;
    }
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    text-align: left;
    gap: 8px;
    padding-top: 14px;
  }
`;

export const HeroRight = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;

  .arch-frame-box {
    position: relative;
    width: 100%;
    max-width: 420px;
    height: 480px;
    border-radius: 180px 180px 20px 20px;
    overflow: hidden;
    background: #FFFFFF;
    box-shadow: 0 14px 40px rgba(224, 18, 125, 0.12), 0 0 0 5px #FFFFFF;
    border: 1.5px solid rgba(224, 18, 125, 0.2);

    @media (max-width: 900px) {
      height: 340px;
      max-width: 280px;
      border-radius: 140px 140px 18px 18px;
    }

    @media (max-width: 480px) {
      height: 270px;
      max-width: 230px;
      border-radius: 120px 120px 16px 16px;
    }

    img.silk-drape {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      transition: transform var(--trans-slow);
    }

    &:hover img.silk-drape {
      transform: scale(1.04);
    }
  }

  .badge-floating {
    position: absolute;
    bottom: 16px;
    right: 16px;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(10px);
    padding: 8px 14px;
    border-radius: var(--radius-md);
    box-shadow: 0 6px 18px rgba(224, 18, 125, 0.14);
    border: 1px solid rgba(224, 18, 125, 0.2);
    display: flex;
    align-items: center;
    gap: 8px;

    @media (max-width: 480px) {
      bottom: 8px;
      right: 8px;
      padding: 6px 10px;
    }

    img {
      width: 32px;
      height: 32px;
      aspect-ratio: 1 / 1;
      border-radius: 50%;
      object-fit: contain;
      display: block;
    }

    .badge-info {
      display: flex;
      flex-direction: column;
      strong {
        font-size: 11.5px;
        color: var(--clr-text-primary);
        font-family: var(--font-serif);
      }
      span {
        font-size: 8.5px;
        color: var(--clr-lotus-pink);
        font-weight: 700;
        letter-spacing: 0.05em;
      }
    }
  }
`;

/* ── 2. LOTUS ESSENCE & BRAND STORY SHOWCASE (Compact) ── */
export const EmblemStorySection = styled.section`
  background: #FFFFFF;
  padding: 50px 36px;
  border-bottom: 1px solid rgba(224, 18, 125, 0.1);
  position: relative;

  @media (max-width: 768px) {
    padding: 36px 16px;
  }
`;

export const EmblemContainer = styled.div`
  max-width: 1160px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 36px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 24px;
  }
`;

export const EmblemVisualBox = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;

  .halo-ring {
    position: absolute;
    width: 220px;
    height: 220px;
    border-radius: 50%;
    border: 2px dashed rgba(224, 18, 125, 0.3);
    animation: spinSlow 35s linear infinite;

    @media (max-width: 480px) {
      width: 180px;
      height: 180px;
    }
  }

  @keyframes spinSlow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .lotus-card {
    width: 170px;
    height: 170px;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    filter: drop-shadow(0 10px 28px rgba(224, 18, 125, 0.22));

    @media (max-width: 480px) {
      width: 140px;
      height: 140px;
    }

    img {
      width: 100%;
      height: 100%;
      aspect-ratio: 1 / 1;
      object-fit: contain;
      display: block;
    }
  }
`;

export const EmblemStoryText = styled.div`
  .eyebrow {
    font-family: var(--font-sans);
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--clr-lotus-pink);
    margin-bottom: 8px;
    display: block;
  }

  h3 {
    font-family: var(--font-serif);
    font-size: clamp(24px, 3.4vw, 38px);
    font-weight: 600;
    color: var(--clr-text-primary);
    line-height: 1.2;
    margin-bottom: 12px;
  }

  p {
    font-family: var(--font-sans);
    font-size: 13.5px;
    color: var(--clr-text-secondary);
    line-height: 1.6;
    margin-bottom: 20px;
  }

  .story-points {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    text-align: left;

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .point {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      background: var(--clr-lotus-soft);
      padding: 12px 14px;
      border-radius: var(--radius-md);
      border: 1px solid rgba(224, 18, 125, 0.12);

      .icon {
        font-size: 20px;
        flex-shrink: 0;
      }

      .text {
        font-size: 11.5px;
        color: var(--clr-text-secondary);
        line-height: 1.45;
        strong {
          display: block;
          color: var(--clr-lotus-deep);
          font-family: var(--font-serif);
          font-size: 14.5px;
          margin-bottom: 2px;
        }
      }
    }
  }
`;

/* ── 3. SHOP BY WEAVE (Clean Responsive Grid) ── */
export const WeaveSection = styled.section`
  background: var(--clr-bg-warm);
  padding: 60px 36px;
  position: relative;
  border-bottom: 1px solid rgba(224, 18, 125, 0.1);

  @media (max-width: 768px) {
    padding: 40px 16px;
  }
`;

export const SectionHeaderCenter = styled.div`
  text-align: center;
  max-width: 680px;
  margin: 0 auto 36px;
  width: 100%;
  box-sizing: border-box;
  padding: 0 12px;

  @media (max-width: 600px) {
    margin-bottom: 22px;
    padding: 0 8px;
  }

  .eyebrow {
    font-family: var(--font-sans);
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--clr-lotus-pink);
    margin-bottom: 6px;
    display: block;
  }

  .title {
    font-family: var(--font-serif);
    font-size: clamp(24px, 6vw, 42px);
    font-weight: 600;
    color: var(--clr-text-primary);
    margin-bottom: 8px;
    line-height: 1.2;
    word-break: break-word;

    em {
      font-style: italic;
      color: var(--clr-lotus-pink);
    }
  }

  .sub {
    font-family: var(--font-sans);
    font-size: 13.5px;
    color: var(--clr-text-secondary);
    line-height: 1.5;

    @media (max-width: 600px) {
      font-size: 12.5px;
    }
  }
`;

export const WeaveGrid = styled.div`
  max-width: 1360px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
    gap: 14px;
  }
`;

export const WeaveTile = styled.div`
  position: relative;
  height: 380px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: #FFFFFF;
  box-shadow: var(--shadow-sm);
  border: 1px solid rgba(224, 18, 125, 0.12);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 20px 16px;
  transition: all var(--trans-fast);

  .tile-bg-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform var(--trans-slow);
  }

  .tile-gradient {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(43, 24, 34, 0.05) 0%,
      rgba(43, 24, 34, 0.3) 55%,
      rgba(43, 24, 34, 0.88) 100%
    );
    z-index: 1;
  }

  .tile-content {
    position: relative;
    z-index: 3;
    color: #FFFFFF;

    .num-label {
      font-family: var(--font-sans);
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #FFB3D9;
      margin-bottom: 4px;
      display: block;
    }

    .weave-title {
      font-family: var(--font-serif);
      font-size: 24px;
      font-weight: 600;
      color: #FFFFFF;
      margin-bottom: 6px;
    }

    .shop-cta-line {
      font-family: var(--font-sans);
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #FFFFFF;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(224, 18, 125, 0.9);
      padding: 5px 12px;
      border-radius: var(--radius-full);
      backdrop-filter: blur(8px);
      transition: all var(--trans-fast);
    }
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-lg);
    border-color: var(--clr-lotus-pink);

    .tile-bg-image {
      transform: scale(1.05);
    }
  }

  @media (max-width: 600px) {
    height: 290px;
  }
`;

/* ── 4. FEATURED PRODUCTS (Compact 2-col on Tablet, Touch-Scroll on Phone) ── */
export const ProductsSection = styled.section`
  background: #FFFFFF;
  padding: 60px 36px;
  border-bottom: 1px solid rgba(224, 18, 125, 0.1);
  width: 100%;
  max-width: 100vw;
  box-sizing: border-box;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 36px 14px;
  }
`;

export const ProductsRow = styled.div`
  max-width: 1360px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    gap: 12px;
    padding: 6px 12px 16px;
    -webkit-overflow-scrolling: touch;
    width: 100%;
    margin: 0;

    &::-webkit-scrollbar {
      height: 4px;
    }
    &::-webkit-scrollbar-thumb {
      background: #F8459E;
      border-radius: 4px;
    }
  }
`;

export const ProductCardBox = styled.div`
  background: #FFFFFF;
  border: 1px solid rgba(224, 18, 125, 0.15);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  box-shadow: 0 3px 12px rgba(224, 18, 125, 0.05);
  transition: all var(--trans-fast);
  box-sizing: border-box;

  @media (max-width: 600px) {
    width: 76vw;
    min-width: 250px;
    max-width: 300px;
    scroll-snap-align: center;
    flex-shrink: 0;
  }

  .image-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    overflow: hidden;
    background: #FDF4F8;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform var(--trans-slow);
    }

    .limited-tag {
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(255, 255, 255, 0.95);
      color: var(--clr-lotus-deep);
      font-family: var(--font-sans);
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      padding: 4px 8px;
      border-radius: var(--radius-full);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
      z-index: 2;
    }

    .wishlist-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: #FFFFFF;
      border: 1px solid rgba(224, 18, 125, 0.2);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);

      svg {
        width: 15px;
        height: 15px;
        fill: ${({ isWishlisted }) => (isWishlisted ? '#E0127D' : 'none')};
        stroke: ${({ isWishlisted }) => (isWishlisted ? '#E0127D' : '#634C58')};
        stroke-width: 1.8;
      }
    }
  }

  .card-info {
    padding: 14px 14px 10px;
    display: flex;
    flex-direction: column;
    flex: 1;

    .weave-badge {
      font-family: var(--font-sans);
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--clr-lotus-pink);
      margin-bottom: 3px;
    }

    .name {
      font-family: var(--font-serif);
      font-size: 16.5px;
      font-weight: 600;
      color: var(--clr-text-primary);
      line-height: 1.25;
      margin-bottom: 4px;
    }

    .fabric-note {
      font-family: var(--font-sans);
      font-size: 11.5px;
      color: var(--clr-text-secondary);
      line-height: 1.4;
      margin-bottom: 8px;
    }

    .price {
      font-family: var(--font-sans);
      font-size: 14.5px;
      font-weight: 700;
      color: var(--clr-lotus-deep);
      margin-top: auto;
    }
  }

  .add-to-bag-btn {
    width: 100%;
    background: var(--clr-lotus-soft);
    color: var(--clr-lotus-deep);
    border: none;
    border-top: 1px solid rgba(224, 18, 125, 0.15);
    font-family: var(--font-sans);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 12px 14px;
    min-height: 42px;
    cursor: pointer;
    transition: all var(--trans-fast);

    &:hover, &:active {
      background: var(--clr-lotus-pink);
      color: #FFFFFF;
    }
  }
`;

/* ── 5. BRIDAL EDIT SHOWCASE (Compact) ── */
export const BridalSection = styled.section`
  background: linear-gradient(135deg, #FFF0F6 0%, #FEE5F0 50%, #FAF0E4 100%);
  padding: 60px 36px;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid rgba(224, 18, 125, 0.15);

  @media (max-width: 768px) {
    padding: 40px 16px;
  }
`;

export const BridalGrid = styled.div`
  max-width: 1360px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 40px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 26px;
    text-align: center;
  }
`;

/* ── 6. CONCIERGE & SERVICES (Clean Grid) ── */
export const ConciergeSection = styled.section`
  background: #FFFFFF;
  padding: 50px 36px;
  border-bottom: 1px solid rgba(224, 18, 125, 0.1);

  @media (max-width: 768px) {
    padding: 36px 16px;
  }
`;

export const ServicesGrid = styled.div`
  max-width: 1360px;
  margin: 0 auto 40px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

export const ServiceCard = styled.div`
  border: 1px solid rgba(224, 18, 125, 0.15);
  border-radius: var(--radius-md);
  padding: 22px 18px;
  background: var(--clr-bg-main);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;

  .icon {
    font-size: 24px;
    margin-bottom: 8px;
  }

  .service-title {
    font-family: var(--font-serif);
    font-size: 18.5px;
    font-weight: 600;
    color: var(--clr-text-primary);
    margin-bottom: 6px;
  }

  .service-desc {
    font-family: var(--font-sans);
    font-size: 12.5px;
    color: var(--clr-text-secondary);
    line-height: 1.5;
  }
`;

export const ConciergeBanner = styled.div`
  background: linear-gradient(135deg, #E0127D 0%, #BA0C65 100%);
  color: #FFFFFF;
  padding: 32px 36px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  box-shadow: 0 10px 28px rgba(224, 18, 125, 0.2);
  max-width: 1360px;
  margin: 0 auto;

  @media (max-width: 900px) {
    flex-direction: column;
    text-align: center;
    padding: 26px 18px;
    gap: 18px;
  }

  .banner-text {
    h4 {
      font-family: var(--font-serif);
      font-size: clamp(22px, 3vw, 30px);
      font-weight: 600;
      margin-bottom: 4px;
    }
    p {
      font-family: var(--font-sans);
      font-size: 13.5px;
      opacity: 0.95;
    }
  }

  .banner-actions {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;

    @media (max-width: 600px) {
      width: 100%;
      flex-direction: column;
      gap: 10px;
    }

    .btn-white {
      background: #FFFFFF;
      color: var(--clr-lotus-deep);
      border: none;
      padding: 12px 24px;
      border-radius: var(--radius-full);
      font-family: var(--font-sans);
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      min-height: 44px;

      @media (max-width: 600px) {
        width: 100%;
      }
    }

    .btn-outline-white {
      background: transparent;
      color: #FFFFFF;
      border: 1.5px solid #FFFFFF;
      padding: 12px 24px;
      border-radius: var(--radius-full);
      font-family: var(--font-sans);
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      min-height: 44px;

      @media (max-width: 600px) {
        width: 100%;
      }
    }
  }
`;

/* ── 7. FOOTER ── */
export const FooterContainer = styled.footer`
  background: #FFFDF9;
  border-top: 1px solid rgba(224, 18, 125, 0.15);
  padding: 50px 36px 30px;
  color: var(--clr-text-primary);

  @media (max-width: 768px) {
    padding: 36px 16px 76px; /* Bottom padding so mobile bar doesn't obscure content */
  }
`;

export const FooterNewsletterRow = styled.div`
  max-width: 1360px;
  margin: 0 auto 36px;
  padding-bottom: 28px;
  border-bottom: 1px solid rgba(224, 18, 125, 0.15);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .headline-group {
    h3 {
      font-family: var(--font-serif);
      font-size: clamp(22px, 3vw, 32px);
      font-weight: 600;
      color: var(--clr-text-primary);
      margin-bottom: 4px;

      em {
        font-style: italic;
        color: var(--clr-lotus-pink);
      }
    }
    p {
      font-family: var(--font-sans);
      font-size: 13px;
      color: var(--clr-text-secondary);
    }
  }

  form.newsletter-form {
    display: flex;
    gap: 8px;
    width: 100%;
    max-width: 440px;

    @media (max-width: 500px) {
      flex-direction: column;
    }

    input {
      flex: 1;
      background: #FFFFFF;
      border: 1.5px solid rgba(224, 18, 125, 0.25);
      border-radius: var(--radius-full);
      color: var(--clr-text-primary);
      font-family: var(--font-sans);
      font-size: 13px;
      padding: 10px 16px;

      &::placeholder {
        color: var(--clr-text-muted);
      }
    }

    button {
      background: var(--gradient-lotus);
      color: #FFFFFF;
      border: none;
      border-radius: var(--radius-full);
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 10px 20px;
      cursor: pointer;
      min-height: 42px;
      white-space: nowrap;
    }
  }
`;

export const FooterColumnsGrid = styled.div`
  max-width: 1360px;
  margin: 0 auto 36px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .col {
    h5 {
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--clr-lotus-pink);
      margin-bottom: 10px;
    }

    ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;

      li a {
        font-family: var(--font-sans);
        font-size: 12.5px;
        color: var(--clr-text-secondary);
        transition: color var(--trans-fast);

        &:hover {
          color: var(--clr-lotus-pink);
        }
      }
    }
  }
`;

export const FooterBottomBrand = styled.div`
  max-width: 1360px;
  margin: 0 auto;
  padding-top: 20px;
  border-top: 1px solid rgba(224, 18, 125, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  .footer-emblem {
    width: 48px;
    height: 48px;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    filter: drop-shadow(0 4px 14px rgba(224, 18, 125, 0.22));
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 100%;
      height: 100%;
      aspect-ratio: 1 / 1;
      object-fit: contain;
      display: block;
    }
  }

  .big-word {
    font-family: var(--font-serif);
    font-size: clamp(24px, 4vw, 36px);
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--clr-text-primary);
  }

  .copyright {
    margin-top: 8px;
    font-family: var(--font-sans);
    font-size: 11px;
    color: var(--clr-text-muted);
  }
`;

/* Mobile Sticky Bottom Action Bar */
export const MobileStickyBottomBar = styled.div`
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100vw;
  max-width: 100vw;
  box-sizing: border-box;
  height: 56px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-top: 1px solid rgba(224, 18, 125, 0.15);
  box-shadow: 0 -3px 16px rgba(224, 18, 125, 0.08);
  z-index: 400;
  padding: 0 12px;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;

  @media (max-width: 640px) {
    display: flex;
  }

  .sticky-bag-btn {
    flex: 1;
    min-width: 0;
    background: var(--gradient-lotus);
    color: #FFFFFF;
    border: none;
    height: 40px;
    border-radius: var(--radius-full);
    font-family: var(--font-sans);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-right: 8px;
    box-shadow: 0 4px 12px rgba(224, 18, 125, 0.25);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .sticky-wa-btn {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border-radius: 50%;
    background: #FFF0F6;
    border: 1.5px solid var(--clr-lotus-pink);
    color: var(--clr-lotus-pink);
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;
