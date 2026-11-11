import styled from 'styled-components';

export const BackdropOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(43, 24, 34, 0.45);
  backdrop-filter: blur(4px);
  z-index: 999;
  animation: fadeIn 0.25s ease;

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

export const CartDropdownContainer = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  width: 420px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #FFFFFF;
  box-shadow: -10px 0 50px rgba(224, 18, 125, 0.15);
  border-left: 1px solid rgba(224, 18, 125, 0.15);
  z-index: 1000;
  animation: slideInRight 0.32s cubic-bezier(0.16, 1, 0.3, 1);

  @keyframes slideInRight {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
    }
  }

  @media (max-width: 480px) {
    width: 100vw;
  }
`;

export const CartHeader = styled.div`
  padding: 24px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(224, 18, 125, 0.12);
  background: linear-gradient(180deg, #FFFFFF 0%, #FFF9FB 100%);

  .title-wrap {
    display: flex;
    align-items: center;
    gap: 10px;

    h3 {
      font-family: var(--font-serif);
      font-size: 26px;
      font-weight: 700;
      color: var(--clr-text-primary);
      margin: 0;
    }

    span.badge {
      background: var(--clr-lotus-soft);
      color: var(--clr-lotus-pink);
      font-size: 11px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: var(--radius-full);
      border: 1px solid rgba(224, 18, 125, 0.2);
    }
  }

  .close-btn {
    background: #FFF0F6;
    border: 1px solid rgba(224, 18, 125, 0.2);
    color: var(--clr-lotus-pink);
    width: 36px;
    height: 36px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    transition: all var(--trans-fast);

    &:hover {
      background: var(--clr-lotus-pink);
      color: #FFFFFF;
      transform: rotate(90deg);
    }
  }
`;

export const CartItems = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow-y: auto;
  padding: 20px 24px;

  &::-webkit-scrollbar {
    width: 5px;
  }
  &::-webkit-scrollbar-thumb {
    background: #F8459E;
    border-radius: 4px;
  }
`;

export const EmptyMessage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: auto 0;
  text-align: center;
  padding: 40px 20px;

  .lotus-icon {
    font-size: 48px;
    margin-bottom: 16px;
  }

  h4 {
    font-family: var(--font-serif);
    font-size: 22px;
    font-weight: 600;
    color: var(--clr-text-primary);
    margin-bottom: 6px;
  }

  p {
    font-size: 13.5px;
    color: var(--clr-text-secondary);
    max-width: 260px;
    line-height: 1.5;
  }
`;

export const CartFooter = styled.div`
  padding: 24px 28px;
  border-top: 1px solid rgba(224, 18, 125, 0.12);
  background: linear-gradient(180deg, #FFF9FB 0%, #FFFFFF 100%);
  display: flex;
  flex-direction: column;
  gap: 14px;

  .total-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;

    span.label {
      font-family: var(--font-sans);
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--clr-text-secondary);
    }

    span.amount {
      font-family: var(--font-sans);
      font-size: 24px;
      font-weight: 800;
      color: var(--clr-lotus-deep);
    }
  }

  .shipping-hint {
    font-size: 12px;
    color: #059669;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 4px;
  }

  .checkout-btn {
    width: 100%;
    background: var(--gradient-lotus);
    color: #FFFFFF;
    border: none;
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 16px;
    border-radius: var(--radius-full);
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(224, 18, 125, 0.3);
    transition: all var(--trans-fast);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 26px rgba(224, 18, 125, 0.45);
      filter: brightness(1.08);
    }
  }
`;
