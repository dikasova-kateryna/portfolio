import type { ReactNode } from 'react'
import './SectionHeading.css'

/** The large title above a group of works. */
export default function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="section-heading">{children}</h2>
}
