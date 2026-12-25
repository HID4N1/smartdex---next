/** One half of the mark. The other half is the same curve turned 180° around (112, 125). */
export const ARC = 'M187 81C172 46 142 25 107 25C68 25 37 52 37 90C37 135 85 152 120 147C82 128 82 86 104 66C125 48 160 52 187 81Z'

/** The two interlocking curves of the SmartDex "S", drawn in currentColor. */
export default function BrandMark({ className }) {
  return (
    <svg className={className} viewBox="35 23 154 204" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={ARC} />
      <path d={ARC} transform="rotate(180 112 125)" />
    </svg>
  )
}
