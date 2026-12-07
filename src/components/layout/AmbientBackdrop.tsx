export type AdminTheme = 'light' | 'dark' | 'cirrel'

export function AmbientBackdrop({ theme = 'light' }: { theme?: AdminTheme }) {
  if (theme === 'cirrel') {
    return (
      <div className="cirrel-backdrop" aria-hidden="true">
        <div className="cirrel-backdrop-blur">
          <i className="cirrel-orb cirrel-orb-1" />
          <i className="cirrel-orb cirrel-orb-2" />
          <i className="cirrel-orb cirrel-orb-3" />
          <i className="cirrel-orb cirrel-orb-4" />
          <i className="cirrel-orb cirrel-orb-5" />
        </div>
      </div>
    )
  }

  return (
    <div
      className={
        theme === 'dark' ? 'silk-backdrop silk-backdrop-dark' : 'silk-backdrop silk-backdrop-light'
      }
      aria-hidden="true"
    >
      {/* Sculpted editorial silk folds behind every glass panel for unmistakable frosted refraction */}
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="silk-wave-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              stopColor={theme === 'dark' ? '#587ea8' : '#6b9ed4'}
              stopOpacity={theme === 'dark' ? '0.32' : '0.42'}
            />
            <stop
              offset="50%"
              stopColor={theme === 'dark' ? '#a88464' : '#deb484'}
              stopOpacity={theme === 'dark' ? '0.24' : '0.36'}
            />
            <stop
              offset="100%"
              stopColor={theme === 'dark' ? '#427c82' : '#6cb6b0'}
              stopOpacity={theme === 'dark' ? '0.30' : '0.40'}
            />
          </linearGradient>
          <linearGradient id="silk-wave-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop
              offset="0%"
              stopColor="#ffffff"
              stopOpacity={theme === 'dark' ? '0.07' : '0.42'}
            />
            <stop
              offset="100%"
              stopColor={theme === 'dark' ? '#3a5c88' : '#80a4cc'}
              stopOpacity={theme === 'dark' ? '0.18' : '0.26'}
            />
          </linearGradient>
          <linearGradient id="silk-wave-3" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop
              offset="0%"
              stopColor={theme === 'dark' ? '#4a7098' : '#7aa4d4'}
              stopOpacity={theme === 'dark' ? '0.22' : '0.32'}
            />
            <stop
              offset="100%"
              stopColor={theme === 'dark' ? '#9e7c62' : '#e2be96'}
              stopOpacity={theme === 'dark' ? '0.18' : '0.28'}
            />
          </linearGradient>
        </defs>
        <path
          d="M0,180 C340,60 620,340 980,210 C1220,120 1350,180 1440,140 L1440,900 L0,900 Z"
          fill="url(#silk-wave-3)"
        />
        <path
          d="M0,360 C320,240 580,500 960,360 C1200,270 1340,340 1440,290 L1440,900 L0,900 Z"
          fill="url(#silk-wave-1)"
        />
        <path
          d="M0,620 C380,480 720,740 1120,580 C1280,515 1380,550 1440,520 L1440,900 L0,900 Z"
          fill="url(#silk-wave-2)"
        />
      </svg>
    </div>
  )
}
