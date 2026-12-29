import Container from "./container";

export default function StatusPage({ code, title, description, children }) {
  return (
    <Container className="flex flex-1 flex-col items-center justify-center py-20 text-center">
      {/* The code hangs like a price tag, echoing the logo. */}
      <span className="relative rotate-3 rounded-2xl rounded-tl-none bg-accent px-9 py-5 font-display text-5xl font-bold text-white">
        <span className="absolute left-3 top-3 size-3 rounded-full bg-brand-amber" />
        {code}
      </span>
      <h1 className="mt-10 text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-md text-lg text-muted">{description}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
    </Container>
  );
}
