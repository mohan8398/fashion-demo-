import styled from 'styled-components';

export const BackgroundImage = styled.div`
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-image: ${({ imageUrl }) => `url(${imageUrl})`};
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
`;

export const DirectoryItemContainer = styled.a`
  position: relative;
  display: block;
  height: 300px;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  text-decoration: none;

  /* Gold-frame border on hover */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border: 2px solid transparent;
    border-radius: 14px;
    transition: border-color 0.3s ease;
    z-index: 2;
    pointer-events: none;
  }

  /* Dark-to-transparent gradient always present */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(44, 26, 14, 0) 30%,
      rgba(44, 26, 14, 0.82) 100%
    );
    z-index: 1;
    transition: opacity 0.3s ease;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: var(--shadow-lg);

    &::before {
      border-color: var(--clr-gold);
    }

    ${BackgroundImage} {
      transform: scale(1.07);
    }
  }

  @media (max-width: 768px) {
    height: 240px;
  }
`;

export const Body = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24px;
  z-index: 3;

  h3 {
    font-family: var(--font-serif);
    font-size: 22px;
    font-weight: 700;
    color: var(--clr-ivory);
    margin: 0 0 4px;
    letter-spacing: 0.3px;
    text-transform: capitalize;
  }

  p {
    font-family: var(--font-sans);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--clr-gold-light);
    display: flex;
    align-items: center;
    gap: 6px;

    &::after {
      content: '→';
      transition: transform 0.25s ease;
    }
  }

  ${DirectoryItemContainer}:hover & p::after {
    transform: translateX(6px);
  }
`;
