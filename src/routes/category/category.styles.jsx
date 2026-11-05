import styled from 'styled-components';

export const CategoryPageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 60px;
`;

export const CategoryHeader = styled.div`
  text-align: center;
  padding: 20px 0 40px;
  max-width: 600px;
  margin: 0 auto;
`;

export const Title = styled.h1`
  font-family: var(--font-serif);
  font-size: clamp(32px, 4vw, 46px);
  font-weight: 700;
  margin: 0 0 10px;
  text-transform: capitalize;
  color: #0f172a;
  letter-spacing: -0.5px;
`;

export const Subtitle = styled.p`
  color: #64748b;
  font-size: 15px;
  margin: 0;
`;

export const CategoryContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: 24px;
  row-gap: 36px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    column-gap: 16px;
    row-gap: 24px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;
