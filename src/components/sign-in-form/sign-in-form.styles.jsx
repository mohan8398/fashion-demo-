import styled from 'styled-components';
import { BaseButton } from '../button/button.styles';

const FormCard = `
  flex: 1;
  min-width: 300px;
  max-width: 420px;
  background: #fff;
  border-radius: 18px;
  padding: 36px 32px;
  border: 1px solid var(--clr-border);
  box-shadow: var(--shadow-sm);

  h2 {
    font-family: var(--font-serif);
    font-size: 26px;
    font-weight: 700;
    color: var(--clr-maroon);
    margin-bottom: 6px;
    letter-spacing: -0.2px;
  }

  .sub {
    font-family: var(--font-sans);
    font-size: 13px;
    color: var(--clr-text-light);
    margin-bottom: 28px;
  }

  @media (max-width: 860px) {
    width: 100%;
    max-width: 420px;
  }
`;

export const SignInContainer = styled.div`
  ${FormCard}
`;

export const ButtonsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;

  button {
    width: 100%;
    min-width: unset;
  }
`;
