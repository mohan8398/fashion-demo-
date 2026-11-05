import styled from 'styled-components';

export const DirectoryContainer = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const HeroBanner = styled.div`
  width: 100%;
  min-height: 420px;
  border-radius: 24px;
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #311042 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  padding: 60px 50px;
  color: #ffffff;
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.4);

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(197, 155, 39, 0.25) 0%, transparent 70%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    min-height: 340px;
    padding: 40px 24px;
  }
`;

export const HeroContent = styled.div`
  max-width: 580px;
  z-index: 1;

  span.badge {
    display: inline-block;
    padding: 6px 14px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 999px;
    margin-bottom: 20px;
    color: #f8fafc;
    backdrop-filter: blur(8px);
  }

  h1 {
    font-family: var(--font-serif);
    font-size: clamp(34px, 5vw, 54px);
    line-height: 1.15;
    margin: 0 0 16px;
    font-weight: 700;
    letter-spacing: -0.5px;
  }

  p {
    font-size: 16px;
    color: #cbd5e1;
    line-height: 1.6;
    margin: 0 0 28px;
    font-weight: 400;
  }
`;

export const HeroButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.5px;
  border-radius: 999px;
  background: #ffffff;
  color: #0f172a;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
    background: #f1f5f9;
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 20px;
  margin-bottom: 8px;

  h2 {
    font-family: var(--font-serif);
    font-size: 28px;
    margin: 0;
    color: #0f172a;
    letter-spacing: -0.5px;
  }

  p {
    margin: 4px 0 0;
    color: #64748b;
    font-size: 14px;
  }
`;

export const DirectoryGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 24px;

  /* First row: 3 columns */
  & > div:nth-child(1),
  & > div:nth-child(2),
  & > div:nth-child(3) {
    grid-column: span 2;
    height: 380px;
  }

  /* Second row: 2 wide showcase columns */
  & > div:nth-child(4),
  & > div:nth-child(5) {
    grid-column: span 3;
    height: 440px;
  }

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);

    & > div:nth-child(1),
    & > div:nth-child(2),
    & > div:nth-child(3),
    & > div:nth-child(4),
    & > div:nth-child(5) {
      grid-column: span 1;
      height: 320px;
    }

    & > div:nth-child(5) {
      grid-column: span 2;
    }
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;

    & > div:nth-child(1),
    & > div:nth-child(2),
    & > div:nth-child(3),
    & > div:nth-child(4),
    & > div:nth-child(5) {
      grid-column: span 1;
      height: 280px;
    }
  }
`;
