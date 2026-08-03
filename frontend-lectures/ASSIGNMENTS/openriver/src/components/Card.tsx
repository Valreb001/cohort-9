import React from 'react'
import { useAccount, useReadContract, useWaitForTransactionReceipt, useWriteContract } from 'wagmi'
import { formatEther } from 'viem'
import { openriverAbi, openriverAddress } from '../contracts'
import Button from './Button'

type MarketData = readonly [boolean, bigint, `0x${string}`, bigint]

const shortenAddress = (value: string) => `${value.slice(0, 6)}...${value.slice(-4)}`

const FALLBACK_IMAGES: Record<string, string> = {
  '8': 'https://picsum.photos/seed/openriver-8/800/800',
  '9': 'https://picsum.photos/seed/openriver-9/800/800',
  '10': 'https://picsum.photos/seed/openriver-10/800/800',
  '11': 'https://picsum.photos/seed/openriver-11/800/800',
}

const Card = ({ tokenId, owner }: { tokenId: bigint; owner?: `0x${string}` }) => {
  const { address } = useAccount()

  const { data: tokenURI, isLoading: isTokenURILoading } = useReadContract({
    abi: openriverAbi,
    address: openriverAddress,
    functionName: 'tokenURI',
    args: [tokenId],
  })

  const { data: marketData, refetch: refetchMarket } = useReadContract({
    abi: openriverAbi,
    address: openriverAddress,
    functionName: 'marketplace',
    args: [tokenId],
  }) as { data: MarketData | undefined; refetch: () => void }

  const { data: tokenOwner, refetch: refetchOwner } = useReadContract({
    abi: openriverAbi,
    address: openriverAddress,
    functionName: 'ownerOf',
    args: [tokenId],
  })

  const {
    writeContract: purchaseNFT,
    data: purchaseHash,
    isPending,
    error: purchaseError,
  } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash: purchaseHash,
  })

  React.useEffect(() => {
    if (isConfirmed) {
      refetchMarket()
      refetchOwner()
    }
  }, [isConfirmed, refetchMarket, refetchOwner])

  const normalizedImageSrc = React.useMemo(() => {
    const fallback = FALLBACK_IMAGES[tokenId.toString()]
    if (fallback) {
      return fallback
    }

    if (typeof tokenURI !== 'string' || !tokenURI) {
      return null
    }

    if (tokenURI.startsWith('ipfs://')) {
      return `https://ipfs.io/ipfs/${tokenURI.replace('ipfs://', '')}`
    }

    return tokenURI
  }, [tokenId, tokenURI])

  const isListed = marketData?.[0] ?? false
  const price = marketData?.[1] ?? BigInt(0)
  const isOwnedByViewer =
    !!address && !!tokenOwner && address.toLowerCase() === (tokenOwner as string).toLowerCase()

  if (owner && (!tokenOwner || (tokenOwner as string).toLowerCase() !== owner.toLowerCase())) {
    return null
  }

  const handleBuy = () => {
    purchaseNFT({
      abi: openriverAbi,
      address: openriverAddress,
      functionName: 'purchase',
      args: [tokenId],
      value: price,
    })
  }

  const buyLabel = isConfirming ? 'Confirming...' : isPending ? 'Buying...' : 'Buy now'

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-100 dark:bg-slate-800">
        {isTokenURILoading ? (
          <div className="h-full w-full animate-pulse bg-slate-200 dark:bg-slate-700" />
        ) : normalizedImageSrc ? (
          <img
            alt={`NFT #${tokenId.toString()}`}
            src={normalizedImageSrc}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <p className="px-4 text-center text-sm text-slate-400">Image unavailable</p>
        )}

        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow ${
            isListed
              ? 'bg-river-600 text-white'
              : 'bg-slate-900/80 text-white dark:bg-slate-100/90 dark:text-slate-900'
          }`}
        >
          {isListed ? 'For sale' : 'Not listed'}
        </span>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            #{tokenId.toString()}
          </h3>
          <span className="text-base font-bold text-slate-900 dark:text-white">
            {isListed ? `${formatEther(price)} ETH` : '—'}
          </span>
        </div>

        {typeof tokenOwner === 'string' && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Owner{isOwnedByViewer ? ' (you)' : ''} · {shortenAddress(tokenOwner)}
          </p>
        )}

        {isListed && !isOwnedByViewer && (
          
          <Button label={buyLabel} onClick={handleBuy} disabled={isPending || isConfirming} />
        )}

        {purchaseError && (
          <p className="text-xs text-red-500">{purchaseError.message.split('\n')[0]}</p>
        )}
        {isConfirmed && <p className="text-xs text-green-600">Purchase confirmed!</p>}
      </div>
    </div>
  )
}

export default Card
