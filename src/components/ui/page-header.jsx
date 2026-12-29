import Container from "./container";

export default function PageHeader({ title, description }) {
  return (
    <div className="border-b border-border bg-surface-secondary">
      <Container className="py-8 sm:py-16">
        <h1 className="max-w-3xl text-3xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-2 max-w-2xl sm:mt-4 sm:text-lg text-muted">{description}</p>
      </Container>
    </div>
  );
}
