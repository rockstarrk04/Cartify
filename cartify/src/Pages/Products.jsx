import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import '../assets/style/Products.css'
import { api } from '../config/api'
import { formatCurrency } from '../utils/format'
import SafeImage from '../Components/SafeImage'

const Products = ({ isAdmin = false }) => {
  const portalBase = isAdmin ? '/adminportal' : '/usersportal'
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let active = true

    api.get('/products')
      .then(response => {
        if (active) setProducts(response.data)
      })
      .catch(error => {
        if (active) {
          console.error('Failed to load products:', error)
          setLoadError('Failed to load products. Please try again.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const navigate = useNavigate()
  const handleViewmorebtn = (id) => {
    navigate(`${portalBase}/viewmore/${id}`)
  }

  const categories = [...new Set(products.map(product => product.category).filter(Boolean))]
  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(product => product.category === selectedCategory)

  return (
    <>
      <div className='products'>
        {isAdmin && (
          <div className="head">
            <button onClick={() => navigate(`${portalBase}/addproduct`)}>
              Add Product
            </button>
          </div>
        )}
        <h1>{selectedCategory === 'all' ? 'All Products' : selectedCategory}</h1>
        <div className="category-filters" aria-label="Filter products by category">
          <button
            type="button"
            className="filter-button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}  
          >
            All
          </button>
          {categories.map((category) => (
            <button
              type="button"
              className="filter-button"
              aria-pressed={selectedCategory === category}
              key={category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      {loading ? (
        <p role="status">Loading products...</p>
      ) : loadError ? (
        <p role="alert">{loadError}</p>
      ) : filteredProducts.length === 0 ? (
        <p role="status">No products found.</p>
      ) : (
        <div className='container'>
          {filteredProducts.map(({ id, title, category, price, rating, image }) => (
            <div className='card' key={id}>
              <div className='category'>{category}</div>
              <SafeImage src={image} alt={title} />
              <div className="title">{title}</div>
              <div className='box'>
                <div className='rating'>{rating.rate}</div>
                <div className='rating'>{rating.count}</div>
              </div>
              <div className='price'>{formatCurrency(price)}</div>
              <div className="btn">
                <button type='button' onClick={() => handleViewmorebtn(id)}>
                  View More
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </>
  )
}

export default Products


