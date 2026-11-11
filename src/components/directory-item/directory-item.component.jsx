import {
  BackgroundImage,
  Body,
  DirectoryItemContainer,
} from './directory-item.styles';

const DirectoryItem = ({ category }) => {
  const { imageUrl, label, subtitle, route } = category;

  return (
    <DirectoryItemContainer href={`/${route}`}>
      <BackgroundImage imageUrl={imageUrl} />
      <Body>
        <h3>{label}</h3>
        <p>{subtitle}</p>
      </Body>
    </DirectoryItemContainer>
  );
};

export default DirectoryItem;
