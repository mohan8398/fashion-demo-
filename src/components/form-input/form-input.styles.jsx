import styled from 'styled-components';

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
  width: 100%;
`;

export const FormInputLabel = styled.label`
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--clr-text-mid);
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  font-family: var(--font-sans);
  font-size: 15px;
  color: var(--clr-text);
  background: var(--clr-ivory);
  border: 1.5px solid var(--clr-border);
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;
  box-sizing: border-box;

  &::placeholder {
    color: var(--clr-text-light);
    font-size: 13px;
  }

  &:hover {
    border-color: var(--clr-gold);
    background: #fff;
  }

  &:focus {
    outline: none;
    border-color: var(--clr-maroon);
    background: #fff;
    box-shadow: 0 0 0 3px rgba(107, 27, 27, 0.08);
  }

  &[type='password'] {
    letter-spacing: 0.15em;
  }
`;
