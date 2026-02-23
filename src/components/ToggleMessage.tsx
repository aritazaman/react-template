import React, { useState } from 'react'

export default function ToggleMessage() {
  const [visible, setVisible] = useState(true)

  return (
    <section>
      <h3>Toggle Message</h3>
      <button onClick={() => setVisible((v) => !v)}>
        {visible ? 'Hide' : 'Show'} message
      </button>

      {visible ? (
        <p>The message is visible — this uses a conditional (ternary).</p>
      ) : (
        <p>The message is hidden.</p>
      )}
    </section>
  )
}
