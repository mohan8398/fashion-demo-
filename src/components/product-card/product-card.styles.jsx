import styled from 'styled-components';

export const ProductCartContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 420px;
  position: relative;
  background: #ffffff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
  border: 1px solid rgba(226, 232, 240, 0.7);
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);

  .image-wrapper {
    width: 100%;
    height: 76%;
    position: relative;
    overflow: hidden;
    background: #f1f5f9;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
  }

  button {
    position: absolute;
    bottom: 110px;
    left: 50%;
    transform: translate(-50%, 15px);
    width: 82%;
    opacity: 0;
    pointer-events: none;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 5;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 32px rgba(15, 23, 42, 0.1);
    border-color: rgba(203, 213, 225, 0.8);

    .image-wrapper img {
      transform: scale(1.06);
    }

    button {
      opacity: 1;
      pointer-events: auto;
      transform: translate(-50%, 0);
    }
  }
`;

export const Footer = styled.div`
  width: 100%;
  height: 24%;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #ffffff;
`;

export const Name = styled.span`
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  letter-spacing: -0.2px;
`;

export const Price = styled.span`
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.3px;

  &::before {
    content: '$';
    font-size: 14px;
    font-weight: 500;
    margin-right: 2px;
    color: #64748b;
  }
`;
