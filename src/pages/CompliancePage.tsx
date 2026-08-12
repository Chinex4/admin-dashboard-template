import { EnterpriseChart } from '../components/charts/EnterpriseChart'
import { ResourceTablePage } from '../components/shared/ResourceTablePage'
import { Card } from '../components/ui/card'
import { complianceControls } from '../mock/data'
import { useGetComplianceControlsQuery } from '../services/baseApi'
import type { ComplianceControl } from '../types/domain'

export function CompliancePage() {
  const frameworks = ['SOC 2', 'ISO 27001', 'GDPR', 'PCI DSS'].map((name, index) => ({ name, value: [96, 94, 91, 89][index] }))
  return (
    <div className="grid gap-5">
      <Card className="p-4"><p className="text-sm font-medium text-slate-500">Overall Compliance Score</p><p className="mt-2 text-4xl font-semibold">94.2%</p></Card>
      <EnterpriseChart title="Framework Compliance" type="bar" data={frameworks} dataKey="value" />
      <ResourceTablePage<ComplianceControl> title="Compliance Controls" description={`${complianceControls.length} mapped controls across SOC 2, ISO 27001, GDPR, and PCI DSS with owner, evidence, and review status.`} useQuery={useGetComplianceControlsQuery} columns={[{ key: 'id', label: 'Control ID' }, { key: 'framework', label: 'Framework' }, { key: 'control', label: 'Control' }, { key: 'owner', label: 'Owner' }, { key: 'evidence', label: 'Evidence' }, { key: 'status', label: 'Status', badge: true }, { key: 'lastReviewed', label: 'Last Reviewed' }, { key: 'nextReview', label: 'Next Review' }]} />
    </div>
  )
}
