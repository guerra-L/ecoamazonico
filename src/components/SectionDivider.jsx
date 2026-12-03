function SectionDivider({ tone = 'light' }) {
  return <div className={`section-rule tone-${tone}`} aria-hidden="true" />
}

export default SectionDivider
