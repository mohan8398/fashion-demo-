import styled from 'styled-components';

export const BaseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 140px;
  height: 48px;
  padding: 0 28px;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  border-radius: var(--radius-full);
  border: none;
  cursor: pointer;
  background: var(--clr-maroon);
  color: var(--clr-gold-pale);
  box-shadow: 0 4px 16px rgba(107, 27, 27, 0.25);
  transition: var(--transition);

  &:hover {
    background: var(--clr-maroon-dark);
    color: var(--clr-gold-light);
    box-shadow: 0 8px 28px rgba(107, 27, 27, 0.4);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const GoogleSignInButton = styled(BaseButton)`
  background: #fff;
  color: var(--clr-maroon);
  border: 1.5px solid var(--clr-border);
  box-shadow: var(--shadow-xs);

  &:hover {
    background: var(--clr-ivory-dark);
    color: var(--clr-maroon-dark);
    border-color: var(--clr-gold);
    box-shadow: var(--shadow-sm);
  }
`;

export const InvertedButton = styled(BaseButton)`
  background: var(--clr-ivory);
  color: var(--clr-maroon);
  border: 1.5px solid var(--clr-gold);

  &:hover {
    background: var(--clr-gold);
    color: var(--clr-maroon-dark);
    border-color: var(--clr-gold);
    box-shadow: var(--shadow-gold);
  }
`;
