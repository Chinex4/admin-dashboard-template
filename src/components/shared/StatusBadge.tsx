import { Badge } from '../ui/badge'

type StatusBadgeProps = {
  value: string
}

export function StatusBadge({ value }: StatusBadgeProps) {
  const lower = value.toLowerCase()
  const tone = lower.includes('active') || lower.includes('approved') || lower.includes('operational') || lower.includes('compliant') ? 'green' : lower.includes('pending') || lower.includes('review') || lower.includes('investigating') || lower.includes('degraded') ? 'amber' : lower.includes('critical') || lower.includes('revoked') || lower.includes('locked') || lower.includes('suspended') || lower.includes('outage') || lower.includes('non') ? 'red' : 'slate'
  return <Badge tone={tone}>{value}</Badge>
}
