export const validateProduct = (product) => {
  const errors = {}
  if (!product.title?.trim()) errors.title = 'Product title is required.'
  if (!product.description?.trim()) {
    errors.description = 'Product description is required.'
  }
  if (!product.category) errors.category = 'Category is required.'
  if (!product.image?.trim()) errors.image = 'Image URL is required.'
  if (!Number.isFinite(Number(product.price)) || Number(product.price) <= 0) {
    errors.price = 'Price must be greater than zero.'
  }

  const rating = Number(product.rating?.rate)
  const count = Number(product.rating?.count)
  if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
    errors.rating = 'Rating must be between 0 and 5.'
  }
  if (!Number.isInteger(count) || count < 0) {
    errors.ratingCount = 'Rating count must be zero or greater.'
  }
  return errors
}

export const validateUser = (user) => {
  const errors = {}
  if (!user.firstName?.trim()) errors.firstName = 'First name is required.'
  if (!user.lastName?.trim()) errors.lastName = 'Last name is required.'
  if (!/^\d{10}$/.test(user.contactNumber?.trim() || '')) {
    errors.contactNumber = 'Enter a valid 10-digit contact number.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email?.trim() || '')) {
    errors.email = 'Enter a valid email address.'
  }
  if (!user.password || user.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }
  if (!user.dateOfBirth) errors.dateOfBirth = 'Date of birth is required.'
  if (!user.place?.trim()) errors.place = 'Place is required.'
  return errors
}
