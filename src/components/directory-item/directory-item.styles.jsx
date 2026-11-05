import styled from 'styled-components';

export const BackgroundImage = styled.div`
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-image: ${({ imageUrl }) => `url(${imageUrl})`};
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.8s ease;
`;

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(15, 23, 42, 0.05) 0%,
    rgba(15, 23, 42, 0.45) 60%,
    rgba(15, 23, 42, 0.8) 100%
  );
  transition: opacity 0.4s ease;
`;

export const Body = styled.div`
  position: absolute;
  bottom: 24px;
  left: 24px;
  right: 24px;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);

  h2 {
    font-family: var(--font-serif);
    font-weight: 700;
    margin: 0;
    font-size: 22px;
    color: #0f172a;
    text-transform: capitalize;
    letter-spacing: -0.3px;
  }

  p {
    margin: 4px 0 0;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: #64748b;
    display: flex;
    align-items: center;
    gap: 6px;

    &::after {
      content: '→';
      display: inline-block;
      transition: transform 0.25s ease;
    }
  }
`;

export const DirectoryItemContainer = styled.div`
  position: relative;
  width: 100%;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    box-shadow: 0 20px 40px rgba(15, 23, 42, 0.16);
    transform: translateY(-6px);

    ${BackgroundImage} {
      transform: scale(1.08);
    }

    ${Body} {
      background: rgba(255, 255, 255, 0.98);
      transform: translateY(-4px);
      box-shadow: 0 14px 35px rgba(0, 0, 0, 0.16);

      p::after {
        transform: translateX(4px);
      }
    }
  }
`;
