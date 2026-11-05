import { Link } from 'react-router-dom';
import ProductCard from '../product-card/product-card.component';

import {
  CategoryPreviewContainer,
  TitleContainer,
  Title,
  ViewAllLink,
  Preview,
} from './category-preview.styles';

const CategoryPreview = ({ title, products }) => {
  return (
    <CategoryPreviewContainer>
      <TitleContainer>
        <Link to={title}>
          <Title>{title}</Title>
        </Link>
        <Link to={title}>
          <ViewAllLink>View Collection &rarr;</ViewAllLink>
        </Link>
      </TitleContainer>
      <Preview>
        {products
          .filter((_, idx) => idx < 4)
          .map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </Preview>
    </CategoryPreviewContainer>
  );
};

export default CategoryPreview;
