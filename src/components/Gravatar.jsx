import { useEffect, useState } from 'react'

async function sha256(text) {
  const data = new TextEncoder().encode(text.trim().toLowerCase())
  const hash = await crypto.subtle.digest('SHA-256', data)
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function Gravatar({ email, size = 32, className = '' }) {
  const [hash, setHash] = useState('')

  useEffect(() => {
    if (email) sha256(email).then(setHash)
  }, [email])

  if (!hash) return <span className={`inline-block rounded-full bg-gray-200 ${className}`} style={{ width: size, height: size }} />

  return (
    <img
      src={`https://www.gravatar.com/avatar/${hash}?s=${size * 2}&d=identicon`}
      alt={email}
      width={size}
      height={size}
      className={`rounded-full ${className}`}
    />
  )
}

export default Gravatar
