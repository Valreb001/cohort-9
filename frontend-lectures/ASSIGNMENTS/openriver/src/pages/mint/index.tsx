import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useAccount, useWaitForTransactionReceipt, useWriteContract } from 'wagmi'
import { openriverAbi, openriverAddress } from '../../contracts'
import Button from '../../components/Button'

const Mint = () => {
  const router = useRouter()
  const { isConnected } = useAccount()
  const { writeContract: mintNFT, data: hash, isPending, error } = useWriteContract()
  const [tokenURI, setTokenURI] = useState('')
  const [royalty, setRoyalty] = useState('')

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({ hash })

  const handleMintNFT = () => {
    mintNFT({
      abi: openriverAbi,
      address: openriverAddress,
      functionName: 'newItem',
      args: [tokenURI, BigInt(royalty || 0)],
    })
  }

  useEffect(() => {
    if (isConfirmed) {
      const timeout = setTimeout(() => router.push('/'), 1500)
      return () => clearTimeout(timeout)
    }
  }, [isConfirmed, router])

  return (
    <div className="mx-auto max-w-lg">
      <div className="mb-8 text-center">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Mint an NFT</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Upload your artwork somewhere (e.g. IPFS) and paste the link below.
        </p>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {!isConnected && (
          <p className="rounded-lg bg-amber-50 px-4 py-2 text-sm text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
            Connect your wallet to mint.
          </p>
        )}

        {tokenURI && (
          <div className="flex h-40 items-center justify-center overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
            <img
              src={tokenURI}
              alt="Preview"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Token URI
          </label>
          <input
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-river-500 focus:ring-2 focus:ring-river-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            type="text"
            placeholder="ipfs://... or https://..."
            value={tokenURI}
            onChange={(e) => setTokenURI(e.target.value)}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Royalty (%)
          </label>
          <input
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none focus:border-river-500 focus:ring-2 focus:ring-river-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            type="number"
            min={0}
            max={100}
            placeholder="0"
            value={royalty}
            onChange={(e) => setRoyalty(e.target.value)}
          />
        </div>

        <Button
          label={isConfirming ? 'Confirming...' : isPending ? 'Minting...' : 'Mint NFT'}
          onClick={handleMintNFT}
          disabled={!isConnected || isPending || isConfirming || !tokenURI}
        />

        {error && <p className="text-sm text-red-500">{error.message.split('\n')[0]}</p>}
        {isConfirmed && <p className="text-sm text-green-600">NFT minted! Redirecting...</p>}
      </div>
    </div>
  )
}

export default Mint
