import { useContext, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { CartContext } from '../../contexts/cart.context';
import { WishlistContext } from '../../contexts/wishlist.context';
import sarees from '../../data/sarees';
import './commerce.styles.scss';

const FILTER_GROUPS = {
  Weave: ['Banarasi', 'Kanjeevaram', 'Chanderi', 'Patola'],
  Occasion: ['Wedding', 'Festive', 'Evening', 'Gifting'],
  Fabric: ['Pure silk', 'Silk cotton', 'Tissue'],
};

const accordionSections = [
  ['Product details', 'Each drape is individually handwoven by skilled artisans. Photography notes: full drape, border close-up, pallu, and weave macro.'],
  ['Fabric and care', 'Store folded in a breathable fabric cover. Keep away from direct sunlight and perfumes. Dry clean recommended.'],
  ['Shipping and returns', 'Complimentary insured shipping. Return policy: [return policy].'],
];

const SareeCard = ({ product }) => {
  const { addItemToCart } = useContext(CartContext);
  const { toggleWishlistItem, isWishlisted } = useContext(WishlistContext);
  const saved = isWishlisted(product.id);

  return (
    <article className="saree-card">
      <div className="saree-card__image-frame">
        <Link to={`/sarees/${product.id}`} aria-label={`View ${product.name}`}>
          <img src={product.imageUrl} alt={`${product.name} — full drape`} loading="lazy" />
        </Link>
        <span className="saree-card__tag">
          {product.tag === 'Limited' ? 'Limited · [N] pieces' : product.tag}
        </span>
        <button
          className={`saree-card__heart${saved ? ' is-saved' : ''}`}
          type="button"
          onClick={() => toggleWishlistItem(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
        >
          <span aria-hidden="true">{saved ? '♥' : '♡'}</span>
        </button>
      </div>
      <div className="saree-card__details">
        <span className="saree-card__weave">{product.weave} · {product.fabric}</span>
        <Link className="saree-card__name" to={`/sarees/${product.id}`}>{product.name}</Link>
        <p className="saree-card__price">₹ [PRICE]</p>
        <p className="saree-card__rating">★ [RATING] ([N])</p>
        <p className="saree-card__stitching">Free blouse stitching available</p>
        <button
          className="commerce-button commerce-button--outline saree-card__bag"
          type="button"
          onClick={() => addItemToCart({ ...product, price: 0, pricePlaceholder: true })}
        >
          Add to bag
        </button>
      </div>
    </article>
  );
};

export const SareeListing = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => {
    const weave = searchParams.get('weave');
    const occasion = searchParams.get('occasion');
    const fabric = searchParams.get('fabric');
    return {
      Weave: weave ? [weave] : [],
      Occasion: occasion ? [occasion] : [],
      Fabric: fabric ? [fabric] : [],
    };
  });
  const [sort, setSort] = useState("What's new");
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [showMore, setShowMore] = useState(false);
  const searchKey = searchParams.toString();

  useEffect(() => {
    const weave = searchParams.get('weave');
    const occasion = searchParams.get('occasion');
    const fabric = searchParams.get('fabric');
    setFilters({
      Weave: weave ? [weave] : [],
      Occasion: occasion ? [occasion] : [],
      Fabric: fabric ? [fabric] : [],
    });
    setQuery(searchParams.get('q') || '');
    setShowMore(false);
  }, [searchKey]);

  const filteredSarees = useMemo(() => {
    const matching = sarees.filter((product) => {
      const matchesFilters = Object.entries(filters).every(([group, values]) =>
        values.length === 0 || values.includes(product[group.toLowerCase()])
      );
      const matchesQuery = `${product.name} ${product.weave} ${product.fabric} ${product.occasion}`
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      return matchesFilters && matchesQuery;
    });

    return [...matching].sort((a, b) => {
      if (sort === 'Name A to Z') return a.name.localeCompare(b.name);
      if (sort === 'Name Z to A') return b.name.localeCompare(a.name);
      return Number(b.tag === 'New') - Number(a.tag === 'New');
    });
  }, [filters, query, sort]);

  const setFilter = (group, value) => {
    setFilters((current) => ({
      ...current,
      [group]: current[group].includes(value)
        ? current[group].filter((item) => item !== value)
        : [...current[group], value],
    }));
    setShowMore(false);
  };

  const clearFilters = () => {
    setFilters({ Weave: [], Occasion: [], Fabric: [] });
    setQuery('');
  };
  const activeChips = Object.entries(filters).flatMap(([group, values]) =>
    values.map((value) => ({ group, value }))
  );
  const visibleSarees = showMore ? filteredSarees : filteredSarees.slice(0, 9);

  return (
    <div className="commerce-page listing-page">
      <div className="commerce-breadcrumb"><Link to="/">Home</Link><span>/</span><span>Sarees</span></div>
      <header className="listing-heading">
        <div>
          <p className="commerce-eyebrow">The handwoven collection</p>
          <h1>Handwoven <em>sarees</em></h1>
          <p className="listing-count">{filteredSarees.length} pieces, thoughtfully chosen</p>
        </div>
        <label className="sort-control">
          <span>Sort by</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option>What's new</option>
            <option>Name A to Z</option>
            <option>Name Z to A</option>
          </select>
        </label>
      </header>

      <div className="listing-layout">
        <aside className="filter-panel" aria-label="Filter sarees">
          <h2>Refine your selection</h2>
          {Object.entries(FILTER_GROUPS).map(([group, values]) => (
            <fieldset className="filter-group" key={group}>
              <legend>{group}</legend>
              {values.map((value) => {
                const checked = filters[group].includes(value);
                return (
                  <button
                    className={`filter-option${checked ? ' is-checked' : ''}`}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    key={value}
                    onClick={() => setFilter(group, value)}
                  >
                    <span className="filter-checkbox" aria-hidden="true">{checked ? '✓' : ''}</span>
                    {value}
                  </button>
                );
              })}
            </fieldset>
          ))}
          <fieldset className="filter-group">
            <legend>Price</legend>
            <p className="price-placeholder">Price range coming soon</p>
          </fieldset>
        </aside>

        <section className="listing-results" aria-label="Saree results">
          <div className="active-filters">
            <div className="filter-chips">
              {activeChips.map(({ group, value }) => (
                <button className="filter-chip" type="button" key={`${group}-${value}`} onClick={() => setFilter(group, value)}>
                  {value}<span aria-hidden="true">×</span>
                </button>
              ))}
              {query && (
                <button className="filter-chip" type="button" onClick={() => setQuery('')}>
                  “{query}”<span aria-hidden="true">×</span>
                </button>
              )}
            </div>
            {(activeChips.length > 0 || query) && (
              <button className="clear-filters" type="button" onClick={clearFilters}>Clear all</button>
            )}
          </div>

          {visibleSarees.length ? (
            <div className="saree-grid">
              {visibleSarees.map((product) => <SareeCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="empty-state">
              <h2>Nothing matches yet</h2>
              <p>Try a different weave, occasion or fabric.</p>
              <button className="commerce-button commerce-button--gold" type="button" onClick={clearFilters}>Clear filters</button>
            </div>
          )}

          <div className="listing-footer">
            <span>Showing {visibleSarees.length} of {filteredSarees.length} pieces</span>
            <button
              className="commerce-button commerce-button--outline"
              type="button"
              disabled={filteredSarees.length <= visibleSarees.length}
              onClick={() => setShowMore((value) => !value)}
            >
              {showMore ? 'Show fewer sarees' : 'Show more sarees'}
            </button>
          </div>
        </section>
      </div>
      <aside className="foil-banner listing-banner">
        <div><p className="commerce-eyebrow">A personal touch</p><h2>Not sure which saree is yours?</h2></div>
        <Link className="commerce-button commerce-button--outline" to="/auth">Book a video call</Link>
      </aside>
    </div>
  );
};

export const SareeProduct = () => {
  const { productId } = useParams();
  const product = sarees.find((item) => item.id === productId) || sarees[0];
  const { addItemToCart } = useContext(CartContext);
  const { toggleWishlistItem, isWishlisted } = useContext(WishlistContext);
  const [colorIndex, setColorIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [blouseOption, setBlouseOption] = useState('unstitched');
  const [size, setSize] = useState('');
  const [addError, setAddError] = useState('');
  const [added, setAdded] = useState(false);
  const [pin, setPin] = useState('');
  const [deliveryResult, setDeliveryResult] = useState(null);
  const [openAccordion, setOpenAccordion] = useState(0);
  const saved = isWishlisted(product.id);
  const navigate = useNavigate();
  const variantImages = [product.imageUrl, ...sarees.filter((item) => item.id !== product.id).slice(0, 3).map((item) => item.imageUrl)];
  const photoNotes = ['Full drape', 'Border close-up', 'Pallu', 'Weave macro'];

  const addToBag = () => {
    if (blouseOption === 'stitched' && !size) {
      setAddError('Please select a blouse size to continue.');
      return;
    }
    setAddError('');
    addItemToCart({
      ...product,
      price: 0,
      pricePlaceholder: true,
      name: `${product.name}${blouseOption === 'stitched' ? ` · stitched ${size}` : ''}`,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  const checkDelivery = (event) => {
    event.preventDefault();
    setDeliveryResult(/^\d{6}$/.test(pin)
      ? { valid: true, text: `Delivery available to ${pin}. Estimated delivery: [X-Y] days.` }
      : { valid: false, text: 'Please enter a valid 6-digit pincode.' });
  };

  return (
    <div className="commerce-page product-page">
      <div className="commerce-breadcrumb">
        <Link to="/">Home</Link><span>/</span><Link to="/sarees">Sarees</Link><span>/</span><span>{product.name}</span>
      </div>
      <div className="product-layout">
        <section className="product-gallery" aria-label="Product photographs">
          <div className="product-thumbnails">
            {photoNotes.map((note, index) => {
              const src = variantImages[(index + colorIndex) % variantImages.length];
              return (
                <button
                  type="button"
                  className={`product-thumbnail${imageIndex === index ? ' is-selected' : ''}`}
                  key={note}
                  aria-label={note}
                  aria-pressed={imageIndex === index}
                  onClick={() => setImageIndex(index)}
                >
                  <img src={src} alt="" />
                  <span>{note}</span>
                </button>
              );
            })}
          </div>
          <div className="product-main-image">
            <img src={variantImages[(imageIndex + colorIndex) % variantImages.length]} alt={`${product.name} — ${photoNotes[imageIndex].toLowerCase()}`} />
          </div>
        </section>

        <section className="product-details">
          <p className="commerce-eyebrow">{product.weave} · {product.fabric}</p>
          <h1>{product.name.split(' ').slice(0, -1).join(' ')} <em>{product.name.split(' ').slice(-1)}</em></h1>
          <p className="product-rating">★ [RATING] · [N] reviews</p>
          <p className="product-limited">Limited · [N] pieces</p>
          <p className="product-price">₹ [PRICE]</p>
          <p className="product-tax">Inclusive of all taxes · Complimentary insured shipping</p>

          <fieldset className="color-selector">
            <legend>Colour: <strong>{product.colors[colorIndex].name}</strong></legend>
            <div className="color-swatches">
              {product.colors.map((color, index) => (
                <button
                  type="button"
                  key={color.name}
                  className={`color-swatch${colorIndex === index ? ' is-selected' : ''}`}
                  style={{ '--swatch-color': color.value }}
                  aria-label={color.name}
                  aria-pressed={colorIndex === index}
                  onClick={() => { setColorIndex(index); setImageIndex(0); }}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="blouse-options">
            <legend>Blouse option</legend>
            <label className={`blouse-choice${blouseOption === 'unstitched' ? ' is-selected' : ''}`}>
              <input type="radio" name="blouse" checked={blouseOption === 'unstitched'} onChange={() => { setBlouseOption('unstitched'); setAddError(''); }} />
              <span>Unstitched blouse piece</span>
            </label>
            <label className={`blouse-choice${blouseOption === 'stitched' ? ' is-selected' : ''}`}>
              <input type="radio" name="blouse" checked={blouseOption === 'stitched'} onChange={() => setBlouseOption('stitched')} />
              <span>Stitch to my size</span>
            </label>
            {blouseOption === 'stitched' && (
              <div className="size-selection">
                <div className="size-buttons" aria-label="Blouse size">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((option) => (
                    <button className={size === option ? 'is-selected' : ''} type="button" key={option} aria-pressed={size === option} onClick={() => { setSize(option); setAddError(''); }}>{option}</button>
                  ))}
                </div>
                <p>Custom measurements are taken after you order. <span>[Add stitching timeline]</span></p>
              </div>
            )}
          </fieldset>

          {addError && <p className="product-error" role="alert">{addError}</p>}
          <div className="product-actions">
            <button className="commerce-button commerce-button--gold product-add" type="button" onClick={addToBag}>{added ? 'Added to bag' : 'Add to bag'}</button>
            <button className={`commerce-button commerce-button--outline product-save${saved ? ' is-selected' : ''}`} type="button" aria-pressed={saved} onClick={() => toggleWishlistItem(product.id)}>
              {saved ? 'Saved to wishlist' : 'Save to wishlist'}
            </button>
          </div>

          <form className="delivery-check" onSubmit={checkDelivery}>
            <label htmlFor="delivery-pin">Check delivery</label>
            <div className="delivery-input-row">
              <input id="delivery-pin" inputMode="numeric" maxLength="6" placeholder="Enter 6-digit pincode" value={pin} onChange={(event) => setPin(event.target.value.replace(/\D/g, ''))} />
              <button className="commerce-button commerce-button--outline" type="submit">Check</button>
            </div>
            <p className={`delivery-result${deliveryResult && !deliveryResult.valid ? ' is-error' : ''}`} role="status" aria-live="polite">
              {deliveryResult?.text || ''}
            </p>
          </form>
          <ul className="product-promises">
            <li>Insured delivery</li><li><Link to="/auth">[return policy]</Link></li><li>Gift wrapping available</li>
          </ul>
        </section>
      </div>

      <aside className="foil-banner stylist-banner">
        <div><p className="commerce-eyebrow">Here for you</p><h2>Speak with a saree stylist</h2></div>
        <a className="commerce-button commerce-button--outline" href="https://wa.me/" target="_blank" rel="noreferrer">WhatsApp a stylist</a>
      </aside>

      <section className="product-accordions" aria-label="More about this saree">
        {accordionSections.map(([title, content], index) => {
          const expanded = openAccordion === index;
          return (
            <div className="product-accordion" key={title}>
              <h2>
                <button type="button" aria-expanded={expanded} onClick={() => setOpenAccordion(expanded ? -1 : index)}>
                  {title}<span aria-hidden="true">{expanded ? '−' : '+'}</span>
                </button>
              </h2>
              {expanded && <p>{content}</p>}
            </div>
          );
        })}
      </section>

      <section className="complete-look">
        <p className="commerce-eyebrow">Thoughtfully paired</p>
        <h2>Complete the <em>look</em></h2>
        <div className="complete-look-grid">
          {sarees.filter((item) => item.id !== product.id).slice(0, 4).map((item) => (
            <Link className="complete-look-card" to={`/sarees/${item.id}`} key={item.id}>
              <img src={item.imageUrl} alt={`${item.name} — full drape`} loading="lazy" />
              <span>{item.name}</span>
              <small>₹ [PRICE]</small>
            </Link>
          ))}
        </div>
      </section>
      <div className="mobile-product-bar">
        <span>₹ [PRICE]</span>
        <button className="commerce-button commerce-button--gold" type="button" onClick={addToBag}>{added ? 'Added to bag' : 'Add to bag'}</button>
      </div>
      <button className="product-back" type="button" onClick={() => navigate('/sarees')}>Back to sarees</button>
    </div>
  );
};
