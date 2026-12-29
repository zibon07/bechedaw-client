import { ChevronLeft, ChevronRight } from "lucide-react";

// Always shows the first, last and neighbouring pages, with gaps between them.
function getPages(page, totalPages) {
  const pages = [];
  for (let number = 1; number <= totalPages; number++) {
    if (number === 1 || number === totalPages || Math.abs(number - page) <= 1) {
      pages.push(number);
    } else if (pages.at(-1) !== "gap") {
      pages.push("gap");
    }
  }
  return pages;
}

const ITEM =
  "grid size-10 place-items-center rounded-full text-sm font-medium transition-colors";

// renderLink lets each page decide whether moving uses the URL or local state.
export default function Pagination({ page, totalPages, renderLink }) {
  if (totalPages <= 1) return null;

  const arrow = (target, label, Icon) =>
    target >= 1 && target <= totalPages ? (
      renderLink(target, {
        "aria-label": label,
        className: `${ITEM} hover:bg-surface-tertiary`,
        children: <Icon className="size-4" aria-hidden="true" />,
      })
    ) : (
      <span className={`${ITEM} text-muted/40`} aria-hidden="true">
        <Icon className="size-4" />
      </span>
    );

  return (
    <nav aria-label="Pages" className="mt-10 flex items-center justify-center gap-1">
      {arrow(page - 1, "Previous page", ChevronLeft)}
      {getPages(page, totalPages).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} className={`${ITEM} text-muted`}>
            …
          </span>
        ) : (
          <span key={item}>
            {renderLink(item, {
              "aria-label": `Page ${item}`,
              "aria-current": item === page ? "page" : undefined,
              className: `${ITEM} ${
                item === page ? "bg-accent text-white" : "hover:bg-surface-tertiary"
              }`,
              children: item,
            })}
          </span>
        )
      )}
      {arrow(page + 1, "Next page", ChevronRight)}
    </nav>
  );
}
