import ProductCard from '../product-card/product-card.component';
import {
  CategoryPreviewContainer,
  TitleRow,
  Title,
  ViewAllLink,
  Preview,
} from './category-preview.styles';

const CategoryPreview = ({ title, products, altBg }) => {
  return (
    <CategoryPreviewContainer alt={altBg}>
      <TitleRow>
        <Title>{title}</Title>
        <ViewAllLink to={title}>View Full Collection</ViewAllLink>
      </TitleRow>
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
