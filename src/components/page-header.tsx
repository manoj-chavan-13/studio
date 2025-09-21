interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="bg-secondary border-b">
      <div className="container py-16 md:py-24 text-center">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  );
}
