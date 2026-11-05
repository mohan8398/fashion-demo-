import styled from 'styled-components';

export const CheckoutContainer = styled.div`
  width: 100%;
  max-width: 960px;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  margin: 30px auto;
  background: #ffffff;
  padding: 40px;
  border-radius: 24px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
  border: 1px solid rgba(226, 232, 240, 0.8);

  @media (max-width: 768px) {
    padding: 24px 16px;
  }
`;

export const CheckoutTitle = styled.h1`
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 30px;
  color: #0f172a;
`;

export const CheckoutHeader = styled.div`
  width: 100%;
  padding-bottom: 16px;
  display: flex;
  justify-content: space-between;
  border-bottom: 2px solid #f1f5f9;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #64748b;
`;

export const HeaderBlock = styled.div`
  width: 23%;

  &:last-child {
    width: 8%;
    text-align: right;
  }
`;

export const Total = styled.div`
  margin-top: 40px;
  margin-left: auto;
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 16px 24px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;

  span.label {
    font-size: 15px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #64748b;
  }

  span.value {
    font-size: 32px;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.5px;
  }
`;
