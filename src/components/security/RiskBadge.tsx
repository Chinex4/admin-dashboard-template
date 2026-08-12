import type { RiskLevel, Severity } from '../../types/domain'
import { Badge } from '../ui/badge'

type RiskBadgeProps = {
  value: RiskLevel | Severity
}

export function RiskBadge({ value }: RiskBadgeProps) {
  const tone = value === 'Critical' || value === 'High' ? 'red' : value === 'Medium' ? 'amber' : value === 'Low' ? 'green' : 'slate'
  return <Badge tone={tone}>{value}</Badge>
}
