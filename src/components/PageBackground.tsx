/** The only page canvas: navy field, racket drawing, one soft orange glow. */
export function PageBackground() {
  return (
    <div className="page-bg" aria-hidden="true">
      <img className="page-bg__art" src="/bg-rackets.webp" alt="" />
      <div className="page-bg__shade" />
      <div className="page-bg__glow" />
    </div>
  )
}
