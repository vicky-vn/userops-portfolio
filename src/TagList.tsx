export function TagList({ tags, label }: { tags: string[]; label?: string }) {
  return (
    <ul className="tags" aria-label={label}>
      {tags.map((tag) => (
        <li
          key={tag}
          onPointerDown={(event) => {
            if (event.pointerType === 'touch') event.currentTarget.dataset.pressed = 'true'
          }}
          onLostPointerCapture={(event) => { delete event.currentTarget.dataset.pressed }}
        >
          {tag}
        </li>
      ))}
    </ul>
  )
}
