import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';

import ProductCard from '../../components/product-card/product-card.component';
import { CategoriesContext } from '../../contexts/categories.context';

import {
  CategoryPageWrapper,
  CategoryHeader,
  Title,
  Subtitle,
  CategoryContainer,
} from './category.styles';

const Category = () => {
  const { category } = useParams();
  const { categoriesMap } = useContext(CategoriesContext);
  const [products, setProducts] = useState(categoriesMap[category]);

  useEffect(() => {
    setProducts(categoriesMap[category]);
  }, [category, categoriesMap]);

  return (
    <CategoryPageWrapper>
      <CategoryHeader>
        <Title>{category}</Title>
        <Subtitle>
          Browse our selection of premium {category}. Designed with precision and contemporary flair.
        </Subtitle>
      </CategoryHeader>
      <CategoryContainer>
        {products &&
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </CategoryContainer>
    </CategoryPageWrapper>
  );
};

export default Category;
