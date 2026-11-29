import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import '../../assets/style/AddProduct.css'
import { api } from '../../config/api'
import { validateProduct } from '../../utils/validation'
import ConfirmDialog from '../ConfirmDialog'

const AddProduct = () => {
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [product, setProduct] = useState({
    title: '',
    price: '',
    description: '',
    category: '',
    image: '',
    rating: {
      rate: '',
      count: ''
    }
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'rate' || name === 'count') {
      setProduct({
        ...product,
        rating: {
          ...product.rating,
          [name]: value
        }
      })
    } else {
      setProduct({
        ...product,
        [name]: value
      })
    }
  }

const handleSubmit = async (e) => {
  e.preventDefault()
  const nextErrors = validateProduct(product)
  setErrors(nextErrors)
  if (Object.keys(nextErrors).length > 0) return
  setConfirmOpen(true)
}

const addProduct = async () => {
  setConfirmOpen(false)
  setSubmitting(true)
  const newProduct = {
    ...product,
    price: Number(product.price),
    rating: {
      rate: Number(product.rating.rate),
      count: Number(product.rating.count)
    }
  }

  try {
      await api.post('/products', newProduct)
      toast.success('Product is added')
      navigate('/adminportal/products')
    } catch {
      toast.error('Failed to add product')
  } finally {
    setSubmitting(false)
  }
}

  return (
    <div className="add-product">
      <div className="form-container">
        <div className="form-header">
          <h2>Add New Product</h2>
          <p>Enter the product details below</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Product Title</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="Enter product title"
              value={product.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Price</label>
              <input
                id="price"
                type="number"
                name="price"
                placeholder="0.00"
                value={product.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={product.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="men's clothing">Men's Clothing</option>
                <option value="women's clothing">Women's Clothing</option>
                <option value="jewelery">Jewelry</option>
                <option value="electronics">Electronics</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Product Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Write a short product description"
              value={product.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Image URL</label>
            <input
              id="image"
              type="url"
              name="image"
              placeholder="https://example.com/product.jpg"
              value={product.image}
              onChange={handleChange}
              required
            />
          </div>

          <div className="rating-section">
            <h3>Product Rating</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="rate">Rating</label>
                <input
                  id="rate"
                  type="number"
                  name="rate"
                  placeholder="e.g. 3.9"
                  value={product.rating.rate}
                  onChange={handleChange}
                  min="0"
                  max="5"
                  step="0.1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="count">Rating Count</label>
                <input
                  id="count"
                  type="number"
                  name="count"
                  placeholder="Number of ratings"
                  value={product.rating.count}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>
            </div>
          </div>

          {Object.values(errors).filter(Boolean).map((error) => (
            <p role="alert" key={error}>{error}</p>
          ))}
          <button className="submit-btn" type="submit" disabled={submitting}>
            {submitting ? 'Adding...' : 'Add Product'}
          </button>
        </form>
      </div>
      <ConfirmDialog
        open={confirmOpen}
        title="Add this product?"
        description={`Publish ${product.title || 'this product'} to the catalog?`}
        confirmLabel="Add product"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={addProduct}
      />
    </div>
  )
}

export default AddProduct
