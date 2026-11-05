import styled from 'styled-components';
import { BaseButton } from '../button/button.styles';

export const SignUpContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 440px;
  background: #ffffff;
  padding: 40px;
  border-radius: 24px;
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);

  h2 {
    font-family: var(--font-serif);
    font-size: 26px;
    font-weight: 700;
    margin: 0 0 8px;
    color: #0f172a;
    letter-spacing: -0.3px;
  }

  span {
    color: #64748b;
    font-size: 14px;
  }

  ${BaseButton} {
    width: 100%;
    margin-top: 10px;
  }

  @media (max-width: 500px) {
    width: 100%;
    padding: 24px;
  }
`;
