import { useCallback, useState } from 'react'
import { isAddress, type Address } from 'viem'

const STORAGE_KEY = 'adashe:contractAddress'

function readInitial(): Address | undefined {
  const stored = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null
  const fallback = import.meta.env.VITE_CONTRACT_ADDRESS as string | undefined
  const candidate = stored || fallback
  return candidate && isAddress(candidate) ? candidate : undefined
}

export function useContractAddress() {
  const [address, setAddressState] = useState<Address | undefined>(readInitial)

  const setAddress = useCallback((value: string) => {
    if (!value) {
      window.localStorage.removeItem(STORAGE_KEY)
      setAddressState(undefined)
      return
    }
    if (!isAddress(value)) return
    window.localStorage.setItem(STORAGE_KEY, value)
    setAddressState(value)
  }, [])

  return { address, setAddress }
}
