import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../assets/style/Viewmore.css';
import { toast } from 'react-toastify';
import { api } from '../config/api'
import { useAuth } from '../context/useAuth'
import { formatCurrency } from '../utils/format'
import ConfirmDialog from '../Components/ConfirmDialog'
import SafeImage from '../Components/SafeImage'

const ViewMore = ({ isAdmin = false }) => {
  const { id: productId } = useParams();
  const navigate = useNavigate();
  const { session } = useAuth()
  const [confirmAction, setConfirmAction] = useState(null)

  const productsPath = isAdmin
    ? '/adminportal/products'
    : '/usersportal/products';

  // Separate state variables
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [deleting, setDeleting] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  // Fetch product
  useEffect(() => {
    const controller = new AbortController();

    api.get(`/products/${productId}`, {
      signal: controller.signal,
    })
      .then(response => {
        setProduct(response.data);
        setLoading(false);
      })
      .catch(error => {
        if (error.code === 'ERR_CANCELED') return;

        console.error('Failed to load product:', error);

        setError(
          error.response?.status === 404
            ? 'Product not found.'
            : 'Failed to load product. Please try again.'
        );

        setLoading(false);
      });

    return () => controller.abort();
  }, [productId]);

  // Delete product
  const handleDelete = async () => {
    setConfirmAction(null)
    setDeleting(true);

    try {
      await api.delete(`/products/${productId}`);

      toast.success('Product is deleted');
      navigate(productsPath);

    } catch (error) {
      console.error('Failed to delete product:', error);
      toast.error('Failed to delete product. Please try again.');
      setDeleting(false);
    }
  };

  // Add product to cart

  const handleAddCart = async () => {
    setConfirmAction(null)
    setAddingToCart(true);

    try {
      // Get existing cart products
      const response = await api.get('/carts', {
        params: { userId: session.id },
      });

      const cartItems = response.data;

      // Check whether the product already exists
      const existingProduct = cartItems.find(
        item => item.productId === product.id && item.userId === session.id
      );

      if (existingProduct) {
        // Update existing product quantity
        await api.patch(
          `/carts/${existingProduct.id}`,
          {
            quantity: existingProduct.quantity + 1
          }
        );

        toast.success('Product quantity updated in cart!');
      } else {
        // Add new product to cart
        const { id: productId, ...cartProduct } = product
        await api.post('/carts', {
          ...cartProduct,
          productId,
          userId: session.id,
          quantity: 1
        });

        toast.success('Product added to cart!');
      }

    } catch (error) {
      console.error('Failed to add product:', error);
      toast.error('Failed to add product to cart');

    } finally {
      setAddingToCart(false);
    }
  };


  // Loading condition
  if (loading) {
    return (
      <div className="viewmore">
        <p className="viewmore-message" role="status">
          Loading product...
        </p>
      </div>
    );
  }

  // Error condition
  if (error) {
    return (
      <div className="viewmore">
        <div className="viewmore-message">
          <p role="alert">{error}</p>

          <button
            type="button"
            onClick={() => navigate(productsPath)}
          >
            Back to products
          </button>
        </div>
      </div>
    );
  }

  // Product details
  const {
    title,
    price,
    description,
    category,
    image,
    rating
  } = product;

  return (
    <>
      <div className="viewmore">
        <div className="card">

          <div className="close">
            <button
              type="button"
              onClick={() => navigate(productsPath)}
            >
              ❌
            </button>
          </div>

          <div className="left">
            <div className="category">
              {category}
            </div>

            <div className="image">
              <SafeImage src={image} alt={title} />
            </div>
          </div>

          <div className="right">

            <div className="title">
              {title}
            </div>

            <div className="description">
              {description}
            </div>

            <div className="box">
              <div className="rating">
                <div className="rate">
                  {rating?.rate}
                </div>

                <div className="count">
                  {rating?.count}
                </div>
              </div>
            </div>

            <div className="price">
              {formatCurrency(price)}
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setConfirmAction('delete')}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Product'}
              </button>
            )}

            {!isAdmin && (
              <button
                type="button"
                onClick={() => setConfirmAction('cart')}
                disabled={addingToCart}
              >
                {addingToCart ? 'Adding...' : 'Add to Cart'}
              </button>
            )}

          </div>
          <ConfirmDialog
            open={confirmAction !== null}
            title={confirmAction === 'delete' ? 'Delete this product?' : 'Add to cart?'}
            description={
              confirmAction === 'delete'
                ? `Remove ${title || 'this product'} from the catalog?`
                : `Add ${title || 'this product'} to your cart?`
            }
            confirmLabel={confirmAction === 'delete' ? 'Delete product' : 'Add to cart'}
            destructive={confirmAction === 'delete'}
            onCancel={() => setConfirmAction(null)}
            onConfirm={confirmAction === 'delete' ? handleDelete : handleAddCart}
          />
        </div>
      </div>
    </>
  );
};

export default ViewMore;
