import Container from "./container";

export default function PageHeader({ title, description }) {
  return (
    <div className="border-b border-border bg-surface-secondary">
      <Container className="py-12 sm:py-16">
        <h1 className="max-w-3xl text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
      </Container>
    </div>
  );
}
