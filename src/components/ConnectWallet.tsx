import { useEffect, useRef, useState } from 'react'
import { useConnect, useConnectors, useConnection, useDisconnect } from 'wagmi'
import { shortenAddress } from '../lib/format'
import { Spinner } from './Spinner'

export function ConnectWallet() {
  const { address, isConnected, isConnecting, isReconnecting } = useConnection()
  const connectors = useConnectors()
  const { connect, isPending, error } = useConnect()
  const { disconnect } = useDisconnect()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  if (isConnected && address) {
    return (
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setOpen((o) => !o)}
          className="glass-card flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-mist-100 transition hover:border-white/20"
        >
          <span className="pulse-dot h-2 w-2 rounded-full bg-teal-400" />
          {shortenAddress(address)}
        </button>
        {open && (
          <div className="glass-card animate-fade-in-up absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-xl">
            <button
              onClick={() => {
                disconnect()
                setOpen(false)
              }}
              className="w-full px-4 py-2.5 text-left text-sm text-rose-300 transition hover:bg-white/5"
            >
              Disconnect
            </button>
          </div>
        )}
      </div>
    )
  }

  const primary = connectors.find((c) => c.id === 'injected') ?? connectors[0]
  const busy = isPending || isConnecting || isReconnecting

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        onClick={() => primary && connect({ connector: primary })}
        disabled={!primary || busy}
        className="glow-btn flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy && <Spinner className="h-4 w-4" />}
        {!primary ? 'No wallet found' : busy ? 'Connecting…' : 'Connect Wallet'}
      </button>
      {error && <span className="max-w-56 text-right text-xs text-rose-400">{error.message.split('\n')[0]}</span>}
    </div>
  )
}
