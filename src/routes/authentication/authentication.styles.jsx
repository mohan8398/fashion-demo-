import styled from 'styled-components';

export const AuthenticationContainer = styled.div`
  min-height: calc(100vh - 120px);
  background: var(--clr-cream);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 60px 24px 80px;
`;

export const AuthBanner = styled.div`
  text-align: center;
  margin-bottom: 48px;

  h2 {
    font-family: var(--font-serif);
    font-size: 36px;
    font-weight: 700;
    color: var(--clr-maroon);
    margin-bottom: 8px;
  }

  p {
    font-family: var(--font-sans);
    font-size: 14px;
    color: var(--clr-text-light);
  }
`;

export const AuthFormsWrap = styled.div`
  display: flex;
  gap: 40px;
  width: 100%;
  max-width: 920px;
  align-items: flex-start;

  @media (max-width: 860px) {
    flex-direction: column;
    align-items: center;
  }
`;
