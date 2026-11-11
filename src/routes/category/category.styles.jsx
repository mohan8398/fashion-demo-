import styled from 'styled-components';

export const CategoryPageWrapper = styled.div`
  background: var(--clr-cream);
  min-height: 100vh;
  padding-bottom: 80px;
`;

export const CategoryBanner = styled.div`
  width: 100%;
  background: var(--clr-maroon);
  padding: 56px 48px 48px;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 60% 50%, rgba(197, 146, 42, 0.18) 0%, transparent 70%);
    pointer-events: none;
  }

  @media (max-width: 640px) {
    padding: 40px 20px 36px;
  }
`;

export const CategoryTitle = styled.h1`
  font-family: var(--font-serif);
  font-size: clamp(32px, 5vw, 54px);
  font-weight: 700;
  color: var(--clr-gold-pale);
  text-transform: capitalize;
  letter-spacing: -0.5px;
  margin-bottom: 10px;
`;

export const CategorySubtitle = styled.p`
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 400;
  color: rgba(245, 230, 192, 0.65);
  letter-spacing: 1px;
  max-width: 500px;
  margin: 0 auto;
`;

export const CategoryContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px;
  max-width: 1300px;
  margin: 48px auto 0;
  padding: 0 48px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    padding: 0 20px;
    gap: 20px;
    margin-top: 32px;
  }
`;
