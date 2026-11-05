import styled, { css } from 'styled-components';

const subColor = '#94a3b8';
const mainColor = '#0f172a';

const shrinkLabelStyles = css`
  top: -12px;
  font-size: 12px;
  font-weight: 600;
  color: ${mainColor};
`;

export const FormInputLabel = styled.label`
  color: ${subColor};
  font-size: 15px;
  font-weight: 400;
  position: absolute;
  pointer-events: none;
  left: 0;
  top: 14px;
  transition: 200ms cubic-bezier(0.16, 1, 0.3, 1) all;
  ${({ shrink }) => shrink && shrinkLabelStyles};
`;

export const Input = styled.input`
  background: transparent;
  color: #0f172a;
  font-size: 16px;
  padding: 12px 0 8px 0;
  display: block;
  width: 100%;
  border: none;
  border-radius: 0;
  border-bottom: 1.5px solid #e2e8f0;
  font-family: inherit;
  transition: border-color 0.25s ease;

  &:focus {
    outline: none;
    border-bottom: 2px solid #0f172a;
  }

  &:focus ~ ${FormInputLabel} {
    ${shrinkLabelStyles};
  }
`;

export const Group = styled.div`
  position: relative;
  margin: 36px 0;

  input[type='password'] {
    letter-spacing: 0.2em;
  }
`;
