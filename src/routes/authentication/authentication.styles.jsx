import styled from 'styled-components';

export const AuthenticationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 48px;
  max-width: 1040px;
  margin: 40px auto;
  padding: 0 20px;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
  }
`;
