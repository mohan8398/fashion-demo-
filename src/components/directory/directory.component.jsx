import DirectoryItem from '../directory-item/directory-item.component';

import {
  DirectoryContainer,
  HeroBanner,
  HeroContent,
  HeroButton,
  SectionHeader,
  DirectoryGrid,
} from './directory.styles';

const categories = [
  {
    id: 1,
    title: 'hats',
    imageUrl: 'https://i.ibb.co/cvpntL1/hats.png',
    route: 'shop/hats',
  },
  {
    id: 2,
    title: 'jackets',
    imageUrl: 'https://i.ibb.co/px2tCc3/jackets.png',
    route: 'shop/jackets',
  },
  {
    id: 3,
    title: 'sneakers',
    imageUrl: 'https://i.ibb.co/0jqHpnp/sneakers.png',
    route: 'shop/sneakers',
  },
  {
    id: 4,
    title: 'womens',
    imageUrl: 'https://i.ibb.co/GCCdy8t/womens.png',
    route: 'shop/womens',
  },
  {
    id: 5,
    title: 'mens',
    imageUrl: 'https://i.ibb.co/R70vBrQ/men.png',
    route: 'shop/mens',
  },
];

const Directory = () => {
  return (
    <DirectoryContainer>
      <HeroBanner>
        <HeroContent>
          <span className='badge'>Season Collection 2026</span>
          <h1>Elegance Reimagined for the Modern Wardrobe</h1>
          <p>
            Explore handcrafted essentials, architectural silhouettes, and curated
            statement pieces engineered for effortless style.
          </p>
          <HeroButton href='/shop'>
            Explore The Collection &rarr;
          </HeroButton>
        </HeroContent>
      </HeroBanner>

      <SectionHeader>
        <div>
          <h2>Curated Categories</h2>
          <p>Handpicked styles designed for timeless expression</p>
        </div>
      </SectionHeader>

      <DirectoryGrid>
        {categories.map((category) => (
          <DirectoryItem key={category.id} category={category} />
        ))}
      </DirectoryGrid>
    </DirectoryContainer>
  );
};

export default Directory;
