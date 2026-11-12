import { useContext } from 'react';
import { Link } from 'react-router-dom';

import { CartContext } from '../../contexts/cart.context';
import Button, { BUTTON_TYPE_CLASSES } from '../button/button.component';
import { ProductCartContainer, Footer, Name, Price } from './product-card.styles';

const ProductCard = ({ product }) => {
  const { name, price, imageUrl } = product;
  const { addItemToCart } = useContext(CartContext);

  const addProductToCart = () => addItemToCart(product);

  return (
    <ProductCartContainer>
      <div className='image-wrapper'>
        <img src={imageUrl} alt={name} loading='lazy' />
        <div className='hover-overlay' />
      </div>
      <Footer>
        <Name><Link to={`/sarees/saree-${((Number(product.id) - 1) % 9) + 1}`}>{name}</Link></Name>
        <Price>{price.toLocaleString('en-IN')}</Price>
      </Footer>
      <Button
        buttonType={BUTTON_TYPE_CLASSES.inverted}
        onClick={addProductToCart}
      >
        Add to Cart
      </Button>
    </ProductCartContainer>
  );
};

export default ProductCard;
