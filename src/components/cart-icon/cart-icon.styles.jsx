import styled from 'styled-components';

export const CartIconContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--clr-ivory-dark);
  border: 1px solid var(--clr-border);
  cursor: pointer;
  transition: var(--transition);

  svg {
    width: 20px;
    height: 20px;
    color: var(--clr-maroon);
  }

  &:hover {
    background: var(--clr-maroon);
    border-color: var(--clr-maroon);

    svg { color: var(--clr-gold-pale); }
  }
`;

export const ItemCount = styled.span`
  position: absolute;
  top: 4px;
  right: 4px;
  background: var(--clr-gold);
  color: var(--clr-maroon-dark);
  font-size: 9px;
  font-weight: 800;
  min-width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1.5px solid #fff;
  font-family: var(--font-sans);
`;
