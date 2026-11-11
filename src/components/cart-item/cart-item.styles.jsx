import styled from 'styled-components';

export const CartItemContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px;
  border-radius: var(--radius-md);
  background: #FFFDF9;
  border: 1px solid rgba(224, 18, 125, 0.12);
  position: relative;
  transition: all var(--trans-fast);

  &:hover {
    border-color: var(--clr-lotus-pink);
    box-shadow: 0 4px 14px rgba(224, 18, 125, 0.08);
  }

  img {
    width: 68px;
    height: 82px;
    object-fit: cover;
    border-radius: 8px;
    flex-shrink: 0;
    border: 1px solid rgba(224, 18, 125, 0.1);
  }
`;

export const ItemDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;

  .name {
    font-family: var(--font-serif);
    font-size: 16px;
    font-weight: 600;
    color: var(--clr-text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .price {
    font-family: var(--font-sans);
    font-size: 14px;
    font-weight: 700;
    color: var(--clr-lotus-deep);
  }

  .qty-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;

    .stepper-btn {
      width: 22px;
      height: 22px;
      border-radius: 4px;
      border: 1px solid rgba(224, 18, 125, 0.25);
      background: #FFFFFF;
      color: var(--clr-lotus-pink);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 12px;
      line-height: 1;
      transition: all var(--trans-fast);

      &:hover {
        background: var(--clr-lotus-pink);
        color: #FFFFFF;
      }
    }

    .qty-num {
      font-family: var(--font-sans);
      font-size: 12px;
      font-weight: 600;
      color: var(--clr-text-secondary);
      min-width: 16px;
      text-align: center;
    }
  }
`;
