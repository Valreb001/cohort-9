import { NextPage } from "next";
import { Cards } from "../../components/Cards";
import { useAccount, useReadContract } from "wagmi";
import { openriverAbi, openriverAddress } from "../../contracts";

const MyNFT: NextPage = () => {
    const { address, isConnected } = useAccount()

    const { data: nftsNum } = useReadContract({
        abi: openriverAbi,
        address: openriverAddress,
        functionName: "tokenIds",
    })

    return (
        <div className="space-y-6">
            <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">My NFTs</h1>
            {isConnected ? (
                <Cards nftNum={nftsNum as bigint | undefined} owner={address} />
            ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    Connect your wallet to see your NFTs.
                </div>
            )}
        </div>
    );
};

export default MyNFT;
