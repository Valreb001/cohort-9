import type { Address } from 'viem'
import { useConnection } from 'wagmi'
import { adasheAbi } from '../contracts/adashe-abi'
import { useContractAction } from '../hooks/useContractAction'
import type { AdasheMember } from '../hooks/useAdasheReads'
import { shortenAddress, statusLabel } from '../lib/format'
import { Spinner } from './Spinner'

type Props = {
  contractAddress?: Address
  currentCollector?: bigint
  collectorMember?: AdasheMember
  onConfirmed: () => void
}

export function CollectPayoutCard({ contractAddress, currentCollector, collectorMember, onConfirmed }: Props) {
  const { address, isConnected } = useConnection()
  const { writeContract, isPending, isConfirming } = useContractAction('Payout collected.', onConfirmed)

  const pending = collectorMember?.paymentStatus === 0
  const isYourTurn =
    Boolean(address) && collectorMember?.addr?.toLowerCase() === address?.toLowerCase() && pending

  const busy = isPending || isConfirming
  const disabled = !isConnected || !contractAddress || !collectorMember || !pending || busy

  return (
    <div className="glass-card animate-fade-in-up flex flex-col rounded-2xl p-5">
      <h3 className="font-display text-lg font-semibold text-mist-100">Collect Payout</h3>
      <p className="mt-1 text-sm text-mist-400">
        Round <span className="text-mist-100">#{currentCollector?.toString() ?? '—'}</span>
      </p>

      <div className="mt-3 rounded-lg border border-white/10 bg-ink-900/40 p-3">
        {collectorMember ? (
          <div className="flex items-center justify-between text-sm">
            <div>
              <p className="font-medium text-mist-100">{collectorMember.name || 'Unnamed'}</p>
              <p className="font-mono text-xs text-mist-400">{shortenAddress(collectorMember.addr)}</p>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                pending ? 'bg-amber-400/15 text-amber-300' : 'bg-teal-500/15 text-teal-300'
              }`}
            >
              {statusLabel(collectorMember.paymentStatus)}
            </span>
          </div>
        ) : (
          <p className="text-sm text-mist-400">No member registered for this turn yet.</p>
        )}
        {isYourTurn && <p className="mt-2 text-xs font-medium text-violet-300">It's your turn to collect! 🎉</p>}
      </div>

      <button
        onClick={() =>
          contractAddress &&
          writeContract({ address: contractAddress, abi: adasheAbi, functionName: 'whoseTurn' })
        }
        disabled={disabled}
        className="glow-btn mt-4 flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
      >
        {busy && <Spinner />}
        {isPending ? 'Confirm in wallet…' : isConfirming ? 'Collecting…' : 'Collect payout'}
      </button>
    </div>
  )
}
