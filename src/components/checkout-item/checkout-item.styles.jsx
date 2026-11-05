import styled from 'styled-components';

export const CheckoutItemContainer = styled.div`
  width: 100%;
  display: flex;
  min-height: 90px;
  border-bottom: 1px solid #f1f5f9;
  padding: 16px 0;
  font-size: 15px;
  align-items: center;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #fafafa;
  }

  @media (max-width: 640px) {
    display: grid;
    grid-template-columns: 70px 1fr auto;
    grid-template-rows: auto auto;
    column-gap: 12px;
    row-gap: 6px;
    padding: 14px 0;
  }
`;

export const ImageContainer = styled.div`
  width: 23%;
  padding-right: 16px;

  img {
    width: 75px;
    height: 90px;
    object-fit: cover;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  }

  @media (max-width: 640px) {
    width: 70px;
    padding-right: 0;
    grid-row: span 2;

    img {
      width: 70px;
      height: 84px;
    }
  }
`;

export const BaseSpan = styled.span`
  width: 23%;
  font-weight: 500;
  color: #1e293b;

  @media (max-width: 640px) {
    width: auto;
  }
`;

export const Quantity = styled(BaseSpan)`
  display: flex;
  align-items: center;

  @media (max-width: 640px) {
    grid-column: 2;
    grid-row: 2;
  }
`;

export const Arrow = styled.div`
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: #f1f5f9;
  color: #334155;
  font-weight: bold;
  user-select: none;
  transition: all 0.2s ease;

  &:hover {
    background: #e2e8f0;
    color: #0f172a;
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const Value = styled.span`
  margin: 0 12px;
  font-weight: 600;
  font-size: 14px;
`;

export const RemoveButton = styled.div`
  width: 8%;
  display: flex;
  justify-content: flex-end;
  cursor: pointer;
  font-size: 18px;
  color: #94a3b8;
  transition: all 0.2s ease;

  &:hover {
    color: #ef4444;
    transform: scale(1.2);
  }

  @media (max-width: 640px) {
    width: auto;
    grid-column: 3;
    grid-row: 1;
    font-size: 20px;
  }
`;
