"use client";

import Pagination from "./pagination";

// Pagination for lists that keep their page in state instead of the URL.
export default function PageButtons({ meta, onChange }) {
  if (!meta) return null;
  return (
    <Pagination
      page={meta.page}
      totalPages={meta.totalPages}
      renderLink={(page, { className, ...props }) => (
        <button
          type="button"
          onClick={() => onChange(page)}
          className={`cursor-pointer ${className}`}
          {...props}
        />
      )}
    />
  );
}
