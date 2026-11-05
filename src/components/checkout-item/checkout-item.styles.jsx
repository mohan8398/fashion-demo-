import styled from 'styled-components';

export const CheckoutItemContainer = styled.div`
  width: 100%;
  display: flex;
  min-height: 110px;
  border-bottom: 1px solid #f1f5f9;
  padding: 20px 0;
  font-size: 16px;
  align-items: center;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #fafafa;
  }
`;

export const ImageContainer = styled.div`
  width: 23%;
  padding-right: 20px;

  img {
    width: 80px;
    height: 95px;
    object-fit: cover;
    border-radius: 10px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  }
`;

export const BaseSpan = styled.span`
  width: 23%;
  font-weight: 500;
  color: #1e293b;
`;

export const Quantity = styled(BaseSpan)`
  display: flex;
  align-items: center;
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
  margin: 0 14px;
  font-weight: 600;
  font-size: 15px;
`;

export const RemoveButton = styled.div`
  width: 8%;
  display: flex;
  justify-content: flex-end;
  cursor: pointer;
  font-size: 20px;
  color: #94a3b8;
  transition: all 0.2s ease;

  &:hover {
    color: #ef4444;
    transform: scale(1.2);
  }
`;
