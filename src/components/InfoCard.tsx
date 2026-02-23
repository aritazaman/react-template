import React from 'react'

export default function InfoCard({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <article className="info-card">
      <h3>{title}</h3>
      {subtitle && <p>{subtitle}</p>}
    </article>
  )
}
