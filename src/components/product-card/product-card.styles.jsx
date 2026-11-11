import styled from 'styled-components';

export const ProductCartContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--clr-border-light);
  box-shadow: var(--shadow-xs);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 14px;
    border: 1.5px solid transparent;
    transition: border-color 0.3s;
    z-index: 1;
    pointer-events: none;
  }

  .image-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    overflow: hidden;
    background: var(--clr-ivory-dark);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .hover-overlay {
      position: absolute;
      inset: 0;
      background: rgba(107, 27, 27, 0.08);
      opacity: 0;
      transition: opacity 0.3s ease;
    }
  }

  button {
    position: absolute;
    bottom: 100px;
    left: 50%;
    transform: translate(-50%, 12px);
    width: 80%;
    opacity: 0;
    pointer-events: none;
    z-index: 5;
    transition: all 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);

    &::before { border-color: var(--clr-gold); }

    .image-wrapper img { transform: scale(1.06); }
    .image-wrapper .hover-overlay { opacity: 1; }

    button {
      opacity: 1;
      pointer-events: auto;
      transform: translate(-50%, 0);
    }
  }
`;

export const Footer = styled.div`
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-top: 1px solid var(--clr-border-light);
`;

export const Name = styled.span`
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 600;
  color: var(--clr-text);
  letter-spacing: 0.2px;
  line-height: 1.3;
`;

export const Price = styled.span`
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 700;
  color: var(--clr-maroon);

  &::before {
    content: '₹';
    font-size: 12px;
    margin-right: 1px;
    color: var(--clr-text-light);
  }
`;
