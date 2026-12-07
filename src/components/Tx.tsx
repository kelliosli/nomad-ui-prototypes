export function Tx({ text }: { text: string }) {
  const parts = text.split('→')
  if (parts.length === 1) return <>{text}</>
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {index > 0 && (
            <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h8.5M8.2 4.2 12.2 8l-4 3.8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {part}
        </span>
      ))}
    </>
  )
}
