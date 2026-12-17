import { uzumakiCrest } from '@/data/uzumaki-crest'

interface UzumakiMarkProps {
  readonly className: string
}

export const UzumakiMark = ({ className }: UzumakiMarkProps) => (
  <svg
    aria-hidden="true"
    viewBox={uzumakiCrest.viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth={uzumakiCrest.strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx={uzumakiCrest.center} cy={uzumakiCrest.center} r={uzumakiCrest.radius} />
    <path d={uzumakiCrest.spiralPath} />
  </svg>
)
