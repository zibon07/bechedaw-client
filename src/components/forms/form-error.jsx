export default function FormError({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
      {children}
    </p>
  );
}
