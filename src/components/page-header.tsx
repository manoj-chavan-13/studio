interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="bg-secondary border-b border-b-black/5">
      <div className="container py-16 md:py-20 text-center">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  );
}
