import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../assets/style/Viewmore.css';
import { toast } from 'react-toastify';

const ViewMore = ({ isAdmin = false }) => {
  const { id: productId } = useParams();
  const navigate = useNavigate();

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

    setLoading(true);
    setError('');
    setProduct(null);

    axios.get(`http://localhost:4000/products/${productId}`, {
      signal: controller.signal
    })
      .then(response => {
        setProduct(response.data);
        setLoading(false);
      })
      .catch(error => {
        if (axios.isCancel(error)) return;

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
    const confirmed = window.confirm(
      'Do you want to delete this product?'
    );

    if (!confirmed) {
      toast.info('Product is not deleted');
      return;
    }

    setDeleting(true);

    try {
      await axios.delete(
        `http://localhost:4000/products/${productId}`
      );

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
    const confirmed = window.confirm(
      'Do you want to add this product to cart?'
    );

    if (!confirmed) {
      toast.info('Product not added to cart');
      return;
    }

    setAddingToCart(true);

    try {
      // Get existing cart products
      const response = await axios.get(
        'http://localhost:4000/carts'
      );

      const cartItems = response.data;

      // Check whether the product already exists
      const existingProduct = cartItems.find(
        item => item.id === product.id
      );

      if (existingProduct) {
        // Update existing product quantity
        await axios.patch(
          `http://localhost:4000/carts/${existingProduct.id}`,
          {
            quantity: existingProduct.quantity + 1
          }
        );

        toast.success('Product quantity updated in cart!');
      } else {
        // Add new product to cart
        await axios.post('http://localhost:4000/carts', {
          ...product,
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
              <img src={image} alt={title} />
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
              Rs.{price}.00/-
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Product'}
              </button>
            )}

            {!isAdmin && (
              <button
                type="button"
                onClick={handleAddCart}
                disabled={addingToCart}
              >
                {addingToCart ? 'Adding...' : 'Add to Cart'}
              </button>
            )}

          </div>
        </div>
      </div>
    </>
  );
};

export default ViewMore;
