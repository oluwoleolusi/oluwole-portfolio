export default function Portrait({ className = '', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <picture>
      <source type="image/webp" srcSet="/images/oluwole-olusi.webp" />
      <img
        src="/images/oluwole-olusi.jpg"
        alt="Portrait of Oluwole Olusi"
        width={651}
        height={651}
        className={`aspect-square w-full rounded-[14px] object-cover ${className}`}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  )
}
