import { ConnectButton } from '@rainbow-me/rainbowkit'
import Link from 'next/link'
import { useRouter } from 'next/router'

const navItems = [
  { href: '/', label: 'Explore' },
  { href: '/mint', label: 'Mint' },
  { href: '/list', label: 'List' },
  { href: '/myNFT', label: 'My NFTs' },
]

const Header = () => {
  const { pathname } = useRouter()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md dark:border-slate-800/70 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-river-400 to-river-700 text-sm font-bold text-white shadow-md shadow-river-500/30">
            OR
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Open River
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full bg-slate-100/80 p-1 sm:flex dark:bg-slate-800/60">
          {navItems.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-white text-river-700 shadow-sm dark:bg-slate-900 dark:text-river-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <ConnectButton showBalance={false} />
      </div>

      <nav className="flex items-center gap-1 overflow-x-auto px-4 pb-3 sm:hidden">
        {navItems.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ${
                active
                  ? 'bg-river-100 text-river-700 dark:bg-slate-800 dark:text-river-300'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}

export default Header
