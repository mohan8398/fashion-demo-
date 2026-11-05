import styled from 'styled-components';

export const CartItemContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  height: 72px;
  gap: 14px;
  padding: 6px;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #f1f5f9;

  img {
    width: 60px;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
  }
`;

export const ItemDetails = styled.div`
  width: calc(100% - 74px);
  display: flex;
  flex-direction: column;
  justify-content: center;

  .name {
    font-size: 13px;
    font-weight: 600;
    color: #1e293b;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .price {
    font-size: 12px;
    font-weight: 500;
    color: #64748b;
    margin-top: 4px;
  }
`;
