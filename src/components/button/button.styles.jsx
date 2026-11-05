import styled from 'styled-components';

export const BaseButton = styled.button`
  min-width: 140px;
  width: auto;
  height: 48px;
  letter-spacing: 0.8px;
  font-size: 13px;
  font-weight: 600;
  padding: 0 24px;
  border-radius: 12px;
  background: linear-gradient(135deg, #111827 0%, #1f2937 100%);
  color: #ffffff;
  text-transform: uppercase;
  font-family: var(--font-sans);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 12px rgba(17, 24, 39, 0.2);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    background: linear-gradient(135deg, #000000 0%, #111827 100%);
    box-shadow: 0 8px 24px rgba(17, 24, 39, 0.35);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 8px rgba(17, 24, 39, 0.25);
  }
`;

export const GoogleSignInButton = styled(BaseButton)`
  background: #ffffff;
  color: #1e293b;
  border: 1px solid #cbd5e1;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);

  &:hover {
    background: #f8fafc;
    color: #0f172a;
    border-color: #94a3b8;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  }
`;

export const InvertedButton = styled(BaseButton)`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  color: #0f172a;
  border: 1px solid rgba(226, 232, 240, 0.9);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);

  &:hover {
    background: #0f172a;
    color: #ffffff;
    border-color: #0f172a;
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.25);
  }
`;
