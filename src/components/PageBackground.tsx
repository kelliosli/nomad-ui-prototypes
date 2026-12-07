/** The only page canvas. Desktop art from 640px, mobile art below that. */
export function PageBackground() {
  return (
    <div className="page-bg" aria-hidden="true">
      <picture>
        <source media="(max-width: 639px)" srcSet="/bg-mobile.webp" type="image/webp" />
        <source media="(max-width: 639px)" srcSet="/bg-mobile.jpg" type="image/jpeg" />
        <source media="(min-width: 640px)" srcSet="/bg-desktop.webp" type="image/webp" />
        <img src="/bg-desktop.jpg" alt="" />
      </picture>
    </div>
  )
}