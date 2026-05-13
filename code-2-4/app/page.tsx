"use client"

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-b from-[var(--color-bg-light)] to-[var(--color-bg-light-secondary)] dark:from-[var(--color-dark-bg)] dark:to-[var(--color-dark-bg-secondary)]">
      <div className="text-center max-w-2xl space-y-8">
        {/* Hero Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white text-balance">
            Navigate the A-Train with Confidence
          </h1>
          <p className="text-lg text-text-muted dark:text-dark-text-muted text-balance">
            Get real-time directions between any stations on the A-Train network. Calibrate once, navigate always.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button className="px-8 py-4 bg-gradient-to-r from-primary to-blue-600 text-white font-semibold rounded-lg hover:from-primary-hover hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
            Start Navigating
          </button>
          <button className="px-8 py-4 bg-[var(--color-bg-light-secondary)] dark:bg-[var(--color-dark-bg-tertiary)] text-slate-900 dark:text-white font-semibold rounded-lg hover:bg-[var(--color-border-light)] dark:hover:bg-[var(--color-dark-border)] transition-colors">
            Learn More
          </button>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16">
          <div className="space-y-2">
            <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center mx-auto">
              <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Accurate Routing</h3>
            <p className="text-sm text-text-muted dark:text-dark-text-muted">Precise pathfinding between stations</p>
          </div>
          <div className="space-y-2">
            <div className="w-10 h-10 bg-info/20 rounded-lg flex items-center justify-center mx-auto">
              <svg className="w-6 h-6 text-info" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Real-time Updates</h3>
            <p className="text-sm text-text-muted dark:text-dark-text-muted">Live navigation feedback</p>
          </div>
          <div className="space-y-2">
            <div className="w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center mx-auto">
              <svg className="w-6 h-6 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Easy Calibration</h3>
            <p className="text-sm text-text-muted dark:text-dark-text-muted">Simple one-time setup</p>
          </div>
        </div>

        {/* Info Section */}
        <div className="pt-8 border-t border-[var(--color-border-light)] dark:border-[var(--color-dark-border)]">
          <p className="text-sm text-text-muted dark:text-dark-text-muted mb-4">
            This is the preview of the polished A-Train Navigation UI. The full interactive experience with routing and
            calibration is available in your Vite application at{" "}
            <code className="bg-[var(--color-bg-light-secondary)] dark:bg-[var(--color-dark-bg-tertiary)] px-2 py-1 rounded text-xs">
              src/main.tsx
            </code>
          </p>
          <p className="text-xs text-text-muted dark:text-dark-text-muted">
            To run the complete app locally:{" "}
            <code className="bg-[var(--color-bg-light-secondary)] dark:bg-[var(--color-dark-bg-tertiary)] px-2 py-1 rounded">
              npm run dev
            </code>
          </p>
        </div>
      </div>
    </div>
  )
}
