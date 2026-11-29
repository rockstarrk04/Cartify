const FALLBACK_IMAGE = '/favicon.png'

const SafeImage = ({ src, alt = '', className, ...props }) => (
  <img
    {...props}
    className={className}
    src={src || FALLBACK_IMAGE}
    alt={alt}
    onError={(event) => {
      event.currentTarget.onerror = null
      event.currentTarget.src = FALLBACK_IMAGE
    }}
  />
)

export default SafeImage
