import { Link } from "react-router-dom";

export default function PagePlaceholder({ title, description }: { title: string; description: string }) {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="rounded-xl border bg-card p-10 text-center shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">{description}</p>
        <p className="mt-6 text-sm text-muted-foreground">
          Want this page fully built next? Ask for it in the chat and we will implement the workflows and data integration.
        </p>
        <div className="mt-6">
          <Link to="/" className="text-primary underline underline-offset-4">Back to Home</Link>
        </div>
      </div>
    </section>
  );
}
