import { useEffect, useRef } from 'react'
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { useToast } from '../components/Toast'

function shortMessage(error: Error): string {
  const withShortMessage = error as Error & { shortMessage?: string }
  return withShortMessage.shortMessage ?? error.message.split('\n')[0]
}

export function useContractAction(successMessage: string, onConfirmed?: () => void) {
  const toast = useToast()
  const { writeContract, data: hash, isPending, error, reset } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const notified = useRef<string | null>(null)

  useEffect(() => {
    if (isSuccess && hash && notified.current !== hash) {
      notified.current = hash
      toast.push('success', successMessage)
      onConfirmed?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess, hash])

  useEffect(() => {
    if (error) toast.push('error', shortMessage(error))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error])

  return { writeContract, isPending, isConfirming, isSuccess, error, hash, reset }
}
