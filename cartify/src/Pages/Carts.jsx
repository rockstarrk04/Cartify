import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../assets/style/Carts.css'
import { api } from '../config/api'
import { useAuth } from '../context/useAuth'
import { formatCurrency } from '../utils/format'
import SafeImage from '../Components/SafeImage'

const Carts = () => {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [pendingItemId, setPendingItemId] = useState(null)
  const [actionError, setActionError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const { session } = useAuth()

  useEffect(() => {
    const controller = new AbortController()

    api.get('/carts', {
      params: { userId: session.id },
      signal: controller.signal,
    })
      .then(response => setCartItems(response.data))
      .catch(error => {
        if (error.code === 'ERR_CANCELED') return

        console.error('Failed to load cart:', error)
        setLoadError('Failed to load your cart. Please try again.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [session.id, reloadKey])

  const updateQuantity = async (item, quantity) => {
    setPendingItemId(item.id)
    setActionError('')

    try {
      await api.patch(`/carts/${item.id}`, { quantity })
      setCartItems(items =>
        items.map(cartItem =>
          cartItem.id === item.id ? { ...cartItem, quantity } : cartItem
        )
      )
    } catch (error) {
      console.error('Failed to update cart quantity:', error)
      setActionError(`Could not update ${item.title}. Please try again.`)
    } finally {
      setPendingItemId(null)
    }
  }

  const removeItem = async (item) => {
    setPendingItemId(item.id)
    setActionError('')

    try {
      await api.delete(`/carts/${item.id}`)
      setCartItems(items => items.filter(cartItem => cartItem.id !== item.id))
    } catch (error) {
      console.error('Failed to remove cart item:', error)
      setActionError(`Could not remove ${item.title}. Please try again.`)
    } finally {
      setPendingItemId(null)
    }
  }

  const totalItems = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0
  )
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  if (loading) {
    return <main className="carts"><p role="status">Loading your cart...</p></main>
  }

  if (loadError) {
    return (
      <main className="carts">
        <p role="alert">{loadError}</p>
        <button type="button" onClick={() => {
          setLoading(true)
          setLoadError('')
          setReloadKey((key) => key + 1)
        }}>
          Retry
        </button>
      </main>
    )
  }

  return (
    <main className="carts">
      <header className="carts-header">
        <div>
          <h1>Your Cart</h1>
          <p>{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
        </div>
        <Link className="continue-shopping" to="/usersportal/products">
          Continue shopping
        </Link>
      </header>

      {actionError && <p className="cart-error" role="alert">{actionError}</p>}

      {cartItems.length === 0 ? (
        <section className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Browse our products and add something you love.</p>
          <Link className="continue-shopping" to="/usersportal/products">
            Browse products
          </Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Cart items">
            {cartItems.map(item => (
              <article className="cart-item" key={item.id}>
                <SafeImage src={item.image} alt={item.title} />
                <div className="cart-item-details">
                  <h2>{item.title}</h2>
                  <p className="cart-item-price">{formatCurrency(item.price)}</p>
                  <div className="quantity-controls" aria-label={`Quantity for ${item.title}`}>
                    <button
                      type="button"
                      aria-label={`Decrease ${item.title} quantity`}
                      disabled={pendingItemId !== null || (Number(item.quantity) || 1) <= 1}
                      onClick={() => updateQuantity(item, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.title} quantity`}
                      disabled={pendingItemId !== null}
                      onClick={() => updateQuantity(item, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-total">
                  <strong>{formatCurrency(item.price * item.quantity)}</strong>
                  <button
                    type="button"
                    className="remove-item"
                    disabled={pendingItemId !== null}
                    onClick={() => removeItem(item)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h2>Order summary</h2>
            <p><span>Items ({totalItems})</span><strong>{formatCurrency(totalPrice)}</strong></p>
            <p className="cart-total"><span>Total</span><strong>{formatCurrency(totalPrice)}</strong></p>
            <Link className="continue-shopping" to="/usersportal/products">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  )
}

export default Carts
