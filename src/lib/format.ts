export function shortenAddress(address?: string, chars = 4): string {
  if (!address) return ''
  return `${address.slice(0, 2 + chars)}…${address.slice(-chars)}`
}

export function formatDuration(seconds: bigint | number | undefined): string {
  if (seconds === undefined) return '—'
  const total = Number(seconds)
  if (total <= 0) return '—'

  const units: [string, number][] = [
    ['d', 86400],
    ['h', 3600],
    ['m', 60],
    ['s', 1],
  ]

  const parts: string[] = []
  let remaining = total
  for (const [label, unitSeconds] of units) {
    const value = Math.floor(remaining / unitSeconds)
    if (value > 0) {
      parts.push(`${value}${label}`)
      remaining -= value * unitSeconds
    }
    if (parts.length === 2) break
  }
  return parts.length > 0 ? parts.join(' ') : '0s'
}

const STATUS_LABELS = ['Pending', 'Paid', 'Collected'] as const

export function statusLabel(status: number | undefined): string {
  if (status === undefined) return '—'
  return STATUS_LABELS[status] ?? 'Unknown'
}
