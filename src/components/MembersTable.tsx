import type { AdasheMember } from '../hooks/useAdasheReads'
import { shortenAddress, statusLabel } from '../lib/format'

type Props = {
  members: { id: number; data?: AdasheMember }[]
  loading: boolean
}

const STATUS_STYLES: Record<number, string> = {
  0: 'bg-amber-400/15 text-amber-300',
  1: 'bg-teal-500/15 text-teal-300',
  2: 'bg-violet-500/15 text-violet-300',
}

export function MembersTable({ members, loading }: Props) {
  return (
    <div className="glass-card animate-fade-in-up overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <h3 className="font-display text-lg font-semibold text-mist-100">Members</h3>
        <span className="text-xs text-mist-400">{members.length} registered</span>
      </div>

      {members.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-mist-400">
          {loading ? 'Loading members…' : 'No one has registered yet — be the first to join.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-wide text-mist-400">
                <th className="px-5 py-2 font-medium">Turn</th>
                <th className="px-5 py-2 font-medium">Name</th>
                <th className="px-5 py-2 font-medium">Address</th>
                <th className="px-5 py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {members.map(({ id, data }) => (
                <tr key={id} className="border-t border-white/5">
                  <td className="px-5 py-3 font-mono text-mist-400">#{data?.turn ?? id}</td>
                  <td className="px-5 py-3 font-medium text-mist-100">{data?.name || '—'}</td>
                  <td className="px-5 py-3 font-mono text-xs text-mist-400">
                    {data ? shortenAddress(data.addr) : '—'}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        data ? STATUS_STYLES[data.paymentStatus] : 'bg-white/5 text-mist-400'
                      }`}
                    >
                      {data ? statusLabel(data.paymentStatus) : '—'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
