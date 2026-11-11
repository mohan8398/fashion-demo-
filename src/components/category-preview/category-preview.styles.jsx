import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const CategoryPreviewContainer = styled.section`
  padding: 60px 48px;
  background: ${({ alt }) => (alt ? 'var(--clr-ivory)' : 'var(--clr-cream)')};
  border-bottom: 1px solid var(--clr-border-light);

  @media (max-width: 768px) {
    padding: 40px 20px;
  }
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  max-width: 1300px;
  margin: 0 auto 32px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

export const Title = styled.h2`
  font-family: var(--font-serif);
  font-size: clamp(24px, 3.5vw, 36px);
  font-weight: 700;
  color: var(--clr-maroon);
  text-transform: capitalize;
  letter-spacing: -0.3px;
`;

export const ViewAllLink = styled(Link)`
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--clr-gold);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: gap 0.2s ease, color 0.2s ease;
  white-space: nowrap;

  &::after { content: '→'; }

  &:hover {
    color: var(--clr-maroon);
    gap: 14px;
  }
`;

export const Preview = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  max-width: 1300px;
  margin: 0 auto;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;
