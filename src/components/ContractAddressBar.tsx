import { useState } from 'react'
import { isAddress } from 'viem'
import { useConnection, useSwitchChain } from 'wagmi'

type Props = {
  address?: `0x${string}`
  onSave: (value: string) => void
}

export function ContractAddressBar({ address, onSave }: Props) {
  const [draft, setDraft] = useState(address ?? '')
  const { chain, chainId } = useConnection()
  const { chains, switchChain, isPending } = useSwitchChain()

  const valid = draft.length === 0 || isAddress(draft)

  return (
    <div className="glass-card animate-fade-in-up rounded-2xl p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-mist-400">
            Adashe contract address
          </label>
          <div className="flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value.trim())}
              placeholder="0x…"
              spellCheck={false}
              className={`w-full rounded-lg border bg-ink-900/60 px-3 py-2 font-mono text-sm text-mist-100 outline-none transition placeholder:text-mist-400/50 focus:border-violet-400/60 ${
                valid ? 'border-white/10' : 'border-rose-400/60'
              }`}
            />
            <button
              onClick={() => isAddress(draft) && onSave(draft)}
              disabled={!isAddress(draft)}
              className="shrink-0 rounded-lg bg-violet-500/20 px-4 py-2 text-sm font-medium text-violet-200 transition hover:bg-violet-500/30 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Use
            </button>
          </div>
          {!valid && <p className="mt-1 text-xs text-rose-400">Not a valid address.</p>}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wide text-mist-400">Network</span>
          <div className="flex gap-1.5">
            {chains.map((c) => (
              <button
                key={c.id}
                onClick={() => switchChain({ chainId: c.id })}
                disabled={isPending}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  chainId === c.id
                    ? 'bg-teal-500/20 text-teal-200 ring-1 ring-teal-400/40'
                    : 'bg-white/5 text-mist-400 hover:bg-white/10'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      {chain === undefined && (
        <p className="mt-3 text-xs text-amber-400">Connect a wallet to confirm which network you're on.</p>
      )}
    </div>
  )
}
