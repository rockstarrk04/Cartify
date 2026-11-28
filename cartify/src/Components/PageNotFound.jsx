import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom';

const PageNotFound = () => {
  const { pathname } = useLocation()
  const homePath = pathname === '/adminportal' || pathname.startsWith('/adminportal/')
    ? '/adminportal/'
    : pathname === '/usersportal' || pathname.startsWith('/usersportal/')
      ? '/usersportal/'
      : '/'

  useEffect(() => {
    document.title = 'Page Not Found'
  }, [])

  return (
    <div className="landingPage page-not-found-page">
      <main className="container page-not-found-container">
        <section className="formbox page-not-found-card" aria-labelledby="page-not-found-title">
          <div className="page-not-found-code" aria-hidden="true">
            <span>4</span>
            <span>0</span>
            <span>4</span>
          </div>

          <p className="page-not-found-eyebrow">CARTIFY</p>
          <h1 id="page-not-found-title">Page not found</h1>
          <p className="page-not-found-description">
            Sorry, the page you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>

          <Link className="page-not-found-button" to={homePath}>
            <span aria-hidden="true">←</span>
            Back to homepage
          </Link>
        </section>
      </main>
    </div>
  )
}

export default PageNotFound