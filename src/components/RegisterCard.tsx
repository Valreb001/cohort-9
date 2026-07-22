import { useState } from 'react'
import type { Address } from 'viem'
import { useConnection } from 'wagmi'
import { adasheAbi } from '../contracts/adashe-abi'
import { useContractAction } from '../hooks/useContractAction'
import { Spinner } from './Spinner'

type Props = {
  contractAddress?: Address
  isFull: boolean
  onConfirmed: () => void
}

export function RegisterCard({ contractAddress, isFull, onConfirmed }: Props) {
  const { isConnected } = useConnection()
  const [name, setName] = useState('')
  const { writeContract, isPending, isConfirming } = useContractAction(
    `Registered "${name}" in the circle.`,
    () => {
      setName('')
      onConfirmed()
    },
  )

  const busy = isPending || isConfirming
  const disabled = !isConnected || !contractAddress || isFull || !name.trim() || busy

  return (
    <div className="glass-card animate-fade-in-up flex flex-col rounded-2xl p-5">
      <h3 className="font-display text-lg font-semibold text-mist-100">Join the Adashe</h3>
      <p className="mt-1 text-sm text-mist-400">Register your name to claim a payout turn.</p>

      <div className="mt-4 flex flex-col gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          maxLength={64}
          className="rounded-lg border border-white/10 bg-ink-900/60 px-3 py-2 text-sm text-mist-100 outline-none transition placeholder:text-mist-400/50 focus:border-violet-400/60"
        />
        <button
          onClick={() =>
            contractAddress &&
            writeContract({ address: contractAddress, abi: adasheAbi, functionName: 'registerForAdashe', args: [name] })
          }
          disabled={disabled}
          className="glow-btn flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          {busy && <Spinner />}
          {isPending ? 'Confirm in wallet…' : isConfirming ? 'Registering…' : isFull ? 'Circle is full' : 'Register'}
        </button>
      </div>
    </div>
  )
}
