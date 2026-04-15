const TEST_LABELS: Record<string, string> = {
  hcm_echo: 'HCM Echo',
  hcm_dna: 'HCM DNA',
  sma_dna: 'SMA DNA',
  pra_dna: 'PRA-b DNA',
  pkd_dna: 'PKD DNA',
  fiv_felv: 'FIV/FeLV',
}

const RESULT_STYLES: Record<string, string> = {
  clear: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  negative: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  normal: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  carrier: 'bg-amber-100 text-amber-800 border-amber-200',
  equivocal: 'bg-amber-100 text-amber-800 border-amber-200',
  affected: 'bg-red-100 text-red-800 border-red-200',
}

const RESULT_ICONS: Record<string, string> = {
  clear: '✓',
  negative: '✓',
  normal: '✓',
  carrier: '~',
  equivocal: '~',
  affected: '✗',
}

type Props = {
  test: string
  result: string
  date?: string
  lab?: string
  compact?: boolean
}

export default function HealthClearanceBadge({ test, result, date, lab, compact = false }: Props) {
  const label = TEST_LABELS[test] ?? test
  const style = RESULT_STYLES[result] ?? 'bg-stone-100 text-stone-700 border-stone-200'
  const icon = RESULT_ICONS[result] ?? '?'

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${style}`}>
        <span>{icon}</span>
        <span>{label}</span>
      </span>
    )
  }

  return (
    <div className={`flex items-start gap-3 p-3 rounded-lg border ${style}`}>
      <span className="text-lg leading-none mt-0.5">{icon}</span>
      <div>
        <div className="font-medium text-sm">{label}</div>
        <div className="text-xs capitalize opacity-80">{result.replace('_', ' ')}</div>
        {lab && <div className="text-xs opacity-70 mt-0.5">{lab}</div>}
        {date && <div className="text-xs opacity-70">{new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}</div>}
      </div>
    </div>
  )
}
