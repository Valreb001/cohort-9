import type { ReactNode } from 'react'
import Header from './Header'

type LayoutProps = {
  children: ReactNode
}

export default function DashboardLayout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>
      <footer className="border-t border-slate-200/70 py-8 text-center text-sm text-slate-500 dark:border-slate-800/70 dark:text-slate-400">
        Built on Open River · Sepolia testnet
      </footer>
    </div>
  )
}
