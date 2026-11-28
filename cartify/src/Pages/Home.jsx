import { Link } from 'react-router-dom'
import '../assets/style/Home.css'

const categories = [
  {
    name: 'Fashion',
    image: 'photo-1483985988355-763728e1935b',
  },
  {
    name: 'Electronics',
    image: 'photo-1505740420928-5e560c06d30e',
  },
  {
    name: 'Beauty',
    image: 'photo-1608248543803-ba4f8c70ae0b',
  },
  {
    name: 'Activewear',
    image: 'photo-1534438327276-14e5300c3a48',
  },
  {
    name: 'Home & Living',
    image: 'photo-1616486338812-3dadae4b4ace',
  },
  {
    name: 'Accessories',
    image: 'photo-1523275335684-37898b6baf30',
  },
]

const products = [
  {
    name: 'Everyday Essential Hoodie',
    category: 'Relaxed fit · Oatmeal',
    price: '$59.99',
    oldPrice: '$74.99',
    badge: 'BESTSELLER',
    reviews: 128,
    image: 'photo-1556821840-3a63f95609a7',
  },
  {
    name: 'Air Motion Sneakers',
    category: 'Lightweight · Cloud white',
    price: '$129.99',
    oldPrice: '$159.99',
    badge: '−20%',
    reviews: 96,
    image: 'photo-1542291026-7eec264c27ff',
  },
  {
    name: 'Studio Wireless Headphones',
    category: 'Over-ear · Midnight',
    price: '$89.99',
    oldPrice: '',
    badge: 'NEW',
    reviews: 74,
    image: 'photo-1505740420928-5e560c06d30e',
  },
  {
    name: 'Series 9 Smartwatch',
    category: 'Smart watch · Graphite',
    price: '$199.99',
    oldPrice: '$229.99',
    badge: '−13%',
    reviews: 53,
    image: 'photo-1523275335684-37898b6baf30',
  },
  {
    name: 'Daytrip Water Bottle',
    category: 'Insulated · Soft black',
    price: '$24.99',
    oldPrice: '',
    badge: 'NEW',
    reviews: 42,
    image: 'photo-1602143407151-7111542de6e8',
  },
  {
    name: 'Everyday Sunglasses',
    category: 'UV protection · Tortoise',
    price: '$39.99',
    oldPrice: '$49.99',
    badge: '−20%',
    reviews: 61,
    image: 'photo-1511499767150-a48a237f0083',
  },
]

const imageUrl = (photoId, width = 720) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`

const Home = ({ portalBase = '/adminportal' }) => {
  const productsPath = `${portalBase}/products`

  return (
    <main className="shop-home">
      <section className="shop-hero">
        <div className="shop-hero-copy">
          <p className="shop-eyebrow">A little something new</p>
          <h1>
            Find your next
            <br />
            <span>everyday favorite.</span>
          </h1>
          <p className="shop-hero-description">
            Thoughtful finds, fresh styles, and feel-good essentials for
            wherever life takes you.
          </p>
          <div className="shop-hero-actions">
            <a className="shop-button shop-button-primary" href="#new-arrivals">
              Shop new arrivals <span aria-hidden="true">→</span>
            </a>
            <a className="shop-button shop-button-secondary" href="#categories">
              Explore categories
            </a>
          </div>
          <div className="shop-social-proof">
            <div className="shop-avatar-stack" aria-hidden="true">
              <img src={imageUrl('photo-1534528741775-53994a69daeb', 80)} alt="" />
              <img src={imageUrl('photo-1500648767791-00dcc994a43e', 80)} alt="" />
              <img src={imageUrl('photo-1531123897727-8f129e1688ce', 80)} alt="" />
            </div>
            <p>
              <strong>50,000+</strong> happy customers and counting
            </p>
          </div>
        </div>

        <div className="shop-hero-visual">
          <img
            className="shop-hero-image"
            src={imageUrl('photo-1529139574466-a303027c1d8b', 1400)}
            alt="Model wearing a modern everyday outfit"
            fetchPriority="high"
          />
          <div className="shop-hero-note">
            <span className="shop-hero-note-icon" aria-hidden="true">✦</span>
            <span>
              <strong>Made for your moment</strong>
              <small>Fresh picks, just for you</small>
            </span>
          </div>
          <div className="shop-hero-discount">
            <strong>20%</strong>
            <span>off your<br />first order</span>
          </div>
        </div>
      </section>

      <section className="shop-benefits" aria-label="Our shopping benefits">
        <div className="shop-benefit">
          <span className="shop-benefit-icon" aria-hidden="true">↗</span>
          <span><strong>Free shipping</strong><small>On orders over $50</small></span>
        </div>
        <div className="shop-benefit">
          <span className="shop-benefit-icon" aria-hidden="true">◇</span>
          <span><strong>Secure payments</strong><small>Shop with confidence</small></span>
        </div>
        <div className="shop-benefit">
          <span className="shop-benefit-icon" aria-hidden="true">↺</span>
          <span><strong>Easy returns</strong><small>30-day return window</small></span>
        </div>
        <div className="shop-benefit">
          <span className="shop-benefit-icon" aria-hidden="true">♡</span>
          <span><strong>Here to help</strong><small>Friendly support, always</small></span>
        </div>
      </section>

      <section className="shop-section" id="categories">
        <div className="shop-section-heading">
          <div>
            <p className="shop-eyebrow">Find your kind of thing</p>
            <h2>Shop by category</h2>
          </div>
          <Link className="shop-text-link" to={productsPath}>
            Browse everything <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="shop-category-grid">
          {categories.map((category) => (
            <Link
              className="shop-category-card"
              to={productsPath}
              key={category.name}
            >
              <img
                src={imageUrl(category.image, 520)}
                alt=""
                loading="lazy"
              />
              <span className="shop-category-shade" />
              <span className="shop-category-label">
                <strong>{category.name}</strong>
                <span>Explore <span aria-hidden="true">↗</span></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="shop-section" id="new-arrivals">
        <div className="shop-section-heading">
          <div>
            <p className="shop-eyebrow">Just landed</p>
            <h2>New arrivals</h2>
          </div>
          <Link className="shop-text-link" to={productsPath}>
            View all products <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="shop-product-grid">
          {products.map((product) => (
            <article className="shop-product-card" key={product.name}>
              <Link
                className="shop-product-image"
                to={productsPath}
                aria-label={`View ${product.name}`}
              >
                <img
                  src={imageUrl(product.image, 640)}
                  alt={product.name}
                  loading="lazy"
                />
                <span className="shop-product-badge">{product.badge}</span>
                <span className="shop-product-favorite" aria-hidden="true">♡</span>
              </Link>
              <div className="shop-product-details">
                <p className="shop-product-category">{product.category}</p>
                <h3>
                  <Link to={productsPath}>{product.name}</Link>
                </h3>
                <div className="shop-product-rating">
                  <span aria-label="Rated 5 out of 5">★★★★★</span>
                  <small>({product.reviews})</small>
                </div>
                <div className="shop-product-price">
                  <strong>{product.price}</strong>
                  {product.oldPrice && <del>{product.oldPrice}</del>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shop-promo-grid" aria-label="Featured collections">
        <article className="shop-promo shop-promo-sale">
          <img
            src={imageUrl('photo-1542291026-7eec264c27ff', 1000)}
            alt=""
            loading="lazy"
          />
          <div className="shop-promo-copy">
            <p className="shop-eyebrow">The weekend edit</p>
            <h2>Good things.<br />Better prices.</h2>
            <p>Save up to 30% on selected everyday favorites.</p>
            <Link className="shop-button shop-button-light" to={productsPath}>
              Shop the edit <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
        <article className="shop-promo shop-promo-collection">
          <img
            src={imageUrl('photo-1534528741775-53994a69daeb', 1000)}
            alt=""
            loading="lazy"
          />
          <div className="shop-promo-copy">
            <p className="shop-eyebrow">The new season</p>
            <h2>Made to move<br />with you.</h2>
            <p>Meet the pieces you'll reach for on repeat.</p>
            <Link className="shop-button shop-button-light" to={productsPath}>
              Explore the collection <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      </section>

      <footer className="shop-footer">
        <p>Good finds, good feelings.</p>
        <span>Thoughtfully picked for everyday life.</span>
      </footer>
    </main>
  )
}

export default Home
