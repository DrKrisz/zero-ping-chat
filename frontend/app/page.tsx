'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Page() {
  const [name, setName] = useState('')
  const [submittedName, setSubmittedName] = useState('Stranger')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault() // Prevents full page reload
    if (name.trim()) {
      setSubmittedName(name.trim())
    }
  }

  return (
    <>
      <h1>Hello, {submittedName}!</h1>
      <Image src="/cat_small.webp" alt="Profile" width={100} height={100} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="nameInput">What is your name:</label>
        <input
          id="nameInput"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Register</button>
      </form>
    </>
  )
}