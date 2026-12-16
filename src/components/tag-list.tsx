export function TagList({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          data-tag
          className="rounded-md bg-accent-soft px-2.5 py-1 text-sm text-ink"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
