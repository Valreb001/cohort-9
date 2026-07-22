import { formatEther } from 'viem'
import { formatDuration } from '../lib/format'

type Props = {
  noOfPeople?: bigint
  maxPeople?: number
  amountPerHead?: bigint
  duration?: bigint
  peopleWhoHavePaid?: bigint
  currentCollector?: bigint
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="glass-card animate-fade-in-up rounded-2xl p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-mist-400">{label}</p>
      <p className={`font-display mt-2 text-2xl font-semibold ${accent ?? 'text-mist-100'}`}>{value}</p>
    </div>
  )
}

export function StatsOverview({
  noOfPeople,
  maxPeople,
  amountPerHead,
  duration,
  peopleWhoHavePaid,
  currentCollector,
}: Props) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <Stat
        label="Members"
        value={maxPeople !== undefined ? `${noOfPeople ?? 0n} / ${maxPeople}` : '—'}
        accent="text-violet-300"
      />
      <Stat
        label="Contribution"
        value={amountPerHead !== undefined ? `${formatEther(amountPerHead)} ETH` : '—'}
        accent="text-teal-300"
      />
      <Stat label="Round Length" value={formatDuration(duration)} />
      <Stat
        label="Paid This Round"
        value={peopleWhoHavePaid !== undefined ? `${peopleWhoHavePaid}` : '—'}
      />
      <Stat
        label="Current Collector"
        value={currentCollector !== undefined ? `#${currentCollector}` : '—'}
        accent="text-amber-300"
      />
    </div>
  )
}
