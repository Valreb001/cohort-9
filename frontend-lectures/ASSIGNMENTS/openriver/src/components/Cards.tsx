import { useReadContract } from "wagmi";
import Card from "./Card";
import { openriverAbi, openriverAddress } from "../contracts";

export const Cards = ({ nftNum, owner }: { nftNum?: bigint; owner?: `0x${string}` }) => {
  const { data: tokenIds, isLoading } = useReadContract({
    abi: openriverAbi,
    address: openriverAddress,
    functionName: "tokenIds",
  })

  const total = nftNum ?? tokenIds

  if (isLoading && nftNum === undefined) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-80 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
        ))}
      </div>
    )
  }

  const count = total ? Number(total) : 0

  if (count === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
        No NFTs to show yet.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }, (_, i) => i + 1).map((index) => (
        <Card key={index} tokenId={BigInt(index)} owner={owner} />
      ))}
    </div>
  )
}
