/** The owner's real portrait (651 × 651; a larger original would allow bigger crops). */
export default function Portrait({ className = '', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <picture>
      <source type="image/webp" srcSet="/images/oluwole-olusi.webp" />
      <img
        src="/images/oluwole-olusi.jpg"
        alt="Portrait of Oluwole Olusi"
        width={651}
        height={651}
        className={`block aspect-square w-full object-cover ${className}`}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  )
}
