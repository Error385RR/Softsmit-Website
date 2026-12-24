import type { Principle } from "@/content/types";

export function PrincipleList({ items }: { items: readonly Principle[] }) {
  return (
    <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => (
        <li key={p.title} className="border-t border-line-strong pt-4">
          <span className="brand-label" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-2 font-semibold">{p.title}</h3>
          <p className="mt-1.5 text-muted">{p.description}</p>
        </li>
      ))}
    </ul>
  );
}
