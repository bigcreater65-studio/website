import { Routes, Route, useLocation } from 'react-router-dom'
import { Suspense, lazy, useEffect } from 'react'
import { Layout } from './layouts/Layout'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const ServicesHub = lazy(() => import('./pages/ServicesHub'))
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'))
const Portfolio = lazy(() => import('./pages/Portfolio'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))
const JaipurLanding = lazy(() => import('./pages/JaipurLanding'))
const BlogIndex = lazy(() => import('./pages/BlogIndex'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[var(--color-bg)]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" aria-label="Loading" />
    </div>
  )
}

function App() {
  return (
    <Layout>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about/" element={<About />} />
          <Route path="/services/" element={<ServicesHub />} />
          <Route path="/portfolio/" element={<Portfolio />} />
          <Route path="/portfolio/:slug/" element={<ProjectDetail />} />
          <Route path="/contact/" element={<Contact />} />
          <Route path="/privacy-policy/" element={<Privacy />} />
          <Route path="/terms-and-conditions/" element={<Terms />} />
          <Route path="/website-development-company-jaipur/" element={<JaipurLanding />} />
          <Route path="/blog/" element={<BlogIndex />} />
          <Route path="/blog/:slug/" element={<BlogPost />} />
          <Route path="/:slug/" element={<ServiceDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}

export default App
