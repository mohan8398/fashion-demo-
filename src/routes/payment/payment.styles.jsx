import styled from 'styled-components';

export const PaymentPageContainer = styled.div`
  width: 100%;
  max-width: 1100px;
  margin: 20px auto 40px;
  display: grid;
  grid-template-columns: 0.95fr 1.25fr;
  gap: 32px;
  align-items: flex-start;

  @media (max-width: 960px) {
    display: flex;
    flex-direction: column;
    gap: 24px;
    margin: 10px auto 30px;
  }
`;

export const GatewaySection = styled.div`
  width: 100%;

  @media (max-width: 960px) {
    order: 2; /* payment gateway comes second on mobile/tablet */
  }
`;

export const SummaryPanel = styled.div`
  background: #ffffff;
  border-radius: 20px;
  border: 1px solid rgba(226, 232, 240, 0.9);
  padding: 28px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 960px) {
    order: 1; /* order summary comes first on mobile/tablet */
  }

  @media (max-width: 640px) {
    padding: 20px 16px;
    border-radius: 16px;
  }

  h3 {
    font-family: var(--font-serif);
    font-size: 20px;
    margin: 0 0 16px;
    color: #0f172a;
    display: flex;
    justify-content: space-between;
    align-items: center;

    span.badge {
      font-size: 12px;
      font-family: var(--font-sans);
      font-weight: 600;
      color: #64748b;
      background: #f1f5f9;
      padding: 4px 12px;
      border-radius: 999px;
    }
  }

  .item-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-height: 320px;
    overflow-y: auto;
    padding-right: 4px;
    margin-bottom: 20px;
  }

  .order-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f1f5f9;

    img {
      width: 52px;
      height: 62px;
      object-fit: cover;
      border-radius: 8px;
    }

    .info {
      flex: 1;
      min-width: 0;

      .name {
        font-size: 13px;
        font-weight: 600;
        color: #1e293b;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qty {
        font-size: 12px;
        color: #64748b;
        margin-top: 2px;
      }
    }

    .price {
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
    }
  }

  .pricing-breakdown {
    border-top: 1.5px dashed #e2e8f0;
    padding-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;

    .row {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      color: #64748b;

      &.highlight {
        color: #10b981;
        font-weight: 600;
      }
    }

    .total-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-top: 8px;
      padding-top: 14px;
      border-top: 1px solid #e2e8f0;

      span.label {
        font-size: 15px;
        font-weight: 700;
        color: #0f172a;
      }

      span.amount {
        font-size: 24px;
        font-weight: 800;
        color: #0f172a;
      }
    }
  }
`;

export const BackLink = styled.button`
  background: none;
  border: none;
  padding: 8px 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  margin-bottom: 16px;
  transition: all 0.2s ease;

  &:hover {
    color: #0f172a;
    transform: translateX(-4px);
  }
`;
