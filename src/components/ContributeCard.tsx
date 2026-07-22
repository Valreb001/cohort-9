import { formatEther, type Address } from 'viem'
import { useConnection } from 'wagmi'
import { adasheAbi } from '../contracts/adashe-abi'
import { useContractAction } from '../hooks/useContractAction'
import { Spinner } from './Spinner'

type Props = {
  contractAddress?: Address
  amountPerHead?: bigint
  hasPaidFully: boolean
  onConfirmed: () => void
}

export function ContributeCard({ contractAddress, amountPerHead, hasPaidFully, onConfirmed }: Props) {
  const { isConnected } = useConnection()
  const { writeContract, isPending, isConfirming } = useContractAction(
    'Contribution paid successfully.',
    onConfirmed,
  )

  const busy = isPending || isConfirming
  const disabled = !isConnected || !contractAddress || amountPerHead === undefined || hasPaidFully || busy

  return (
    <div className="glass-card animate-fade-in-up flex flex-col rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-mist-100">Contribute</h3>
        {hasPaidFully && (
          <span className="rounded-full bg-teal-500/15 px-2.5 py-0.5 text-xs font-medium text-teal-300">Paid</span>
        )}
      </div>
      <p className="mt-1 text-sm text-mist-400">
        Pay your fixed share of{' '}
        <span className="font-mono text-mist-100">{amountPerHead !== undefined ? `${formatEther(amountPerHead)} ETH` : '—'}</span>{' '}
        for this round.
      </p>

      <button
        onClick={() =>
          contractAddress &&
          amountPerHead !== undefined &&
          writeContract({
            address: contractAddress,
            abi: adasheAbi,
            functionName: 'payYourAdasheContribution',
            value: amountPerHead,
          })
        }
        disabled={disabled}
        className="glow-btn mt-4 flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
      >
        {busy && <Spinner />}
        {isPending ? 'Confirm in wallet…' : isConfirming ? 'Paying…' : hasPaidFully ? 'Already paid' : 'Pay contribution'}
      </button>
    </div>
  )
}
