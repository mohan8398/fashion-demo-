import styled, { css } from 'styled-components';

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
  width: 100%;
  text-align: left;
`;

export const FormInputLabel = styled.label`
  color: #334155;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.3px;
  text-transform: capitalize;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const Input = styled.input`
  background: #f8fafc;
  color: #0f172a;
  font-size: 15px;
  font-family: inherit;
  padding: 12px 16px;
  width: 100%;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  transition: all 0.2s ease;
  box-sizing: border-box;

  &::placeholder {
    color: #94a3b8;
    font-size: 14px;
  }

  &:hover {
    border-color: #cbd5e1;
    background: #ffffff;
  }

  &:focus {
    outline: none;
    border-color: #0f172a;
    background: #ffffff;
    box-shadow: 0 0 0 4px rgba(15, 23, 42, 0.08);
  }

  &[type='password'] {
    letter-spacing: 0.2em;
  }
`;
