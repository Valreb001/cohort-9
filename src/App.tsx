import { ToastProvider } from './components/Toast'
import { ConnectWallet } from './components/ConnectWallet'
import { ContractAddressBar } from './components/ContractAddressBar'
import { StatsOverview } from './components/StatsOverview'
import { RegisterCard } from './components/RegisterCard'
import { ContributeCard } from './components/ContributeCard'
import { CollectPayoutCard } from './components/CollectPayoutCard'
import { MembersTable } from './components/MembersTable'
import { useContractAddress } from './hooks/useContractAddress'
import { useAdasheReads } from './hooks/useAdasheReads'

function Dashboard() {
  const { address: contractAddress, setAddress } = useContractAddress()
  const reads = useAdasheReads(contractAddress)
  const isFull = reads.maxPeople !== undefined && (reads.noOfPeople ?? 0n) >= BigInt(reads.maxPeople)

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="glow-btn font-display flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold text-white">
            VJM
          </div>
          <div>
            <h1 className="font-display text-xl font-semibold text-mist-100">VJM.Adashe</h1>
            <p className="text-xs text-mist-400">On-chain rotating savings circle</p>
          </div>
        </div>
        <ConnectWallet />
      </header>

      <ContractAddressBar address={contractAddress} onSave={setAddress} />

      {!contractAddress ? (
        <div className="glass-card animate-fade-in-up rounded-2xl p-10 text-center text-mist-400">
          Enter a deployed Adashe contract address above to get started.
        </div>
      ) : (
        <>
          <StatsOverview
            noOfPeople={reads.noOfPeople}
            maxPeople={reads.maxPeople}
            amountPerHead={reads.amountPerHead}
            duration={reads.duration}
            peopleWhoHavePaid={reads.peopleWhoHavePaid}
            currentCollector={reads.currentCollector}
          />

          <div className="grid gap-4 lg:grid-cols-3">
            <RegisterCard contractAddress={contractAddress} isFull={isFull} onConfirmed={reads.refetchAll} />
            <ContributeCard
              contractAddress={contractAddress}
              amountPerHead={reads.amountPerHead}
              hasPaidFully={reads.hasPaidFully}
              onConfirmed={reads.refetchAll}
            />
            <CollectPayoutCard
              contractAddress={contractAddress}
              currentCollector={reads.currentCollector}
              collectorMember={reads.collectorMember}
              onConfirmed={reads.refetchAll}
            />
          </div>

          <MembersTable members={reads.members} loading={reads.membersLoading} />
        </>
      )}

      <footer className="mt-4 pb-4 text-center text-xs text-mist-400">
        Built for your easy savings. Made with culture by <a href="https://adashe.xyz" className="underline">the VRJM company</a>.
      </footer>
    </div>
  )
}

function App() {
  return (
    <ToastProvider>
      <Dashboard />
    </ToastProvider>
  )
}

export default App
