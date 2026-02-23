import React from 'react'

export type Item = {
  id: number
  title: string
  description?: string
  featured?: boolean
}

export default function SimpleList({ items }: { items: Item[] }) {
  return (
    <section>
      <h3>Items</h3>
      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <strong>{it.title}</strong>
            {it.description ? ` - ${it.description}` : ''}
            {it.featured ? '' : ''}
          </li>
        ))}
      </ul>
    </section>
  )
}
