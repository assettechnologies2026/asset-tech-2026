import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="text-5xl">Page not found</h1>
      <p className="mt-4 text-mu">The page you’re looking for doesn’t exist or has moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <LinkButton href="/">Back to home</LinkButton>
        <LinkButton href="/products" variant="outline">Browse products</LinkButton>
      </div>
    </div>
  );
}
