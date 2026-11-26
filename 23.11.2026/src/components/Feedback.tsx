import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface RequestErrorProps {
  children: ReactNode
  onRetry: () => void
}

export function RequestError({ children, onRetry }: RequestErrorProps) {
  return (
    <div className="feedback">
      <p role="alert">{children}</p>
      <button type="button" onClick={onRetry}>Повторить</button>
    </div>
  )
}

export function NotFound({ children }: { children: ReactNode }) {
  return (
    <section className="panel">
      <h1>404 · {children}</h1>
      <Link to="/users">К списку участников</Link>
    </section>
  )
}
