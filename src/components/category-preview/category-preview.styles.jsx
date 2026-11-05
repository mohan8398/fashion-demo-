import styled from 'styled-components';

export const CategoryPreviewContainer = styled.section`
  display: flex;
  flex-direction: column;
  margin-bottom: 50px;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
`;

export const Title = styled.h2`
  font-family: var(--font-serif);
  font-size: 28px;
  font-weight: 700;
  margin: 0;
  text-transform: capitalize;
  letter-spacing: -0.5px;
  color: #0f172a;
`;

export const ViewAllLink = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #475569;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  padding: 6px 14px;
  border-radius: 999px;
  background: #f1f5f9;
  transition: all 0.2s ease;

  &:hover {
    color: #0f172a;
    background: #e2e8f0;
    transform: translateX(2px);
  }
`;

export const Preview = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: 24px;
  row-gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;
