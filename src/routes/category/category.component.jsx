import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../../components/product-card/product-card.component';
import { CategoriesContext } from '../../contexts/categories.context';
import {
  CategoryPageWrapper,
  CategoryBanner,
  CategoryTitle,
  CategorySubtitle,
  CategoryContainer,
} from './category.styles';

const subtitleMap = {
  kanjivaram: 'Handwoven pure silk with traditional zari borders from Kanchipuram weavers',
  banarasi: 'Heritage silk brocades from the ghats of Varanasi — adorned with Meenakari & Jangla',
  'mysore silk': 'Royal crepe silks with Kasuti embroidery — the pride of Karnataka\'s weavers',
  bridal: 'Exquisitely crafted sarees for the most sacred celebrations of your life',
  patola: 'Double-ikat silk masterpieces from Patan — UNESCO-recognised intangible heritage',
};

const Category = () => {
  const { category } = useParams();
  const { categoriesMap } = useContext(CategoriesContext);
  const [products, setProducts] = useState(categoriesMap[category]);

  useEffect(() => {
    setProducts(categoriesMap[category]);
  }, [category, categoriesMap]);

  return (
    <CategoryPageWrapper>
      <CategoryBanner>
        <div className='gold-divider' style={{ marginBottom: '14px' }}><span>✦</span></div>
        <CategoryTitle>{category}</CategoryTitle>
        <CategorySubtitle>
          {subtitleMap[category] || `Handcrafted ${category} sarees — woven with tradition and pride`}
        </CategorySubtitle>
      </CategoryBanner>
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
