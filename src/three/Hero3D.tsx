import { Suspense, lazy, useEffect, useState, type MutableRefObject } from 'react'

const Hero3DScene = lazy(() => import('./Hero3DScene'))

function StaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[radial-gradient(ellipse_at_center,_rgba(52,120,246,0.35)_0%,_rgba(39,216,232,0.12)_35%,_transparent_70%)]"
    />
  )
}

export function Hero3D({ scrollProgress }: { scrollProgress?: MutableRefObject<number> } = {}) {
  const [shouldRender3D, setShouldRender3D] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reducedMotion) {
      // Defer mounting the 3D scene until after first paint so it never blocks the hero text/LCP.
      const idle = 'requestIdleCallback' in window ? window.requestIdleCallback : (cb: () => void) => setTimeout(cb, 200)
      idle(() => setShouldRender3D(true))
    }
  }, [])

  if (!shouldRender3D) {
    return <StaticFallback />
  }

  return (
    <Suspense fallback={<StaticFallback />}>
      <Hero3DScene scrollProgress={scrollProgress} />
    </Suspense>
  )
}
