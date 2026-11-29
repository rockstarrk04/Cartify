import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../assets/style/Home.css'
import { api } from '../config/api'
import { formatCurrency } from '../utils/format'
import SafeImage from '../Components/SafeImage'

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

const imageUrl = (photoId, width = 720) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`

const Home = ({ portalBase = '/adminportal' }) => {
  const productsPath = `${portalBase}/products`
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [featuredLoading, setFeaturedLoading] = useState(true)
  const [featuredError, setFeaturedError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    api.get('/products', { signal: controller.signal })
      .then((response) => setFeaturedProducts(response.data.slice(0, 6)))
      .catch((error) => {
        if (error.code !== 'ERR_CANCELED') {
          setFeaturedError('Featured products could not be loaded.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setFeaturedLoading(false)
      })
    return () => controller.abort()
  }, [])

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
              <SafeImage src={imageUrl('photo-1534528741775-53994a69daeb', 80)} alt="" />
              <SafeImage src={imageUrl('photo-1500648767791-00dcc994a43e', 80)} alt="" />
              <SafeImage src={imageUrl('photo-1531123897727-8f129e1688ce', 80)} alt="" />
            </div>
            <p>
              <strong>50,000+</strong> happy customers and counting
            </p>
          </div>
        </div>

        <div className="shop-hero-visual">
          <SafeImage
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
          <span><strong>Free shipping</strong><small>On orders over ₹50</small></span>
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
              <SafeImage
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
          {featuredLoading ? (
            <p role="status">Loading featured products...</p>
          ) : featuredError ? (
            <p role="alert">{featuredError}</p>
          ) : featuredProducts.map((product) => (
            <article className="shop-product-card" key={product.id}>
              <Link
                className="shop-product-image"
                to={`${portalBase}/viewmore/${product.id}`}
                aria-label={`View ${product.title}`}
              >
                <SafeImage
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                />
                <span className="shop-product-badge">NEW</span>
                <span className="shop-product-favorite" aria-hidden="true">♡</span>
              </Link>
              <div className="shop-product-details">
                <p className="shop-product-category">{product.category}</p>
                <h3>
                  <Link to={`${portalBase}/viewmore/${product.id}`}>{product.title}</Link>
                </h3>
                <div className="shop-product-rating">
                  <span aria-label="Rated 5 out of 5">★★★★★</span>
                  <small>({product.rating?.count || 0})</small>
                </div>
                <div className="shop-product-price">
                  <strong>{formatCurrency(product.price)}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shop-promo-grid" aria-label="Featured collections">
        <article className="shop-promo shop-promo-sale">
          <SafeImage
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
          <SafeImage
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
