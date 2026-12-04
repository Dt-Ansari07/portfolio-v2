import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start px-6 py-24">
      <p className="text-accent font-mono text-xs tracking-widest">404 / Not found</p>
      <h1 className="text-fg-strong mt-3 text-2xl font-semibold">This page does not exist</h1>
      <p className="text-fg-muted mt-2 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist, or it moved.
      </p>
      <LinkButton href="/" className="mt-6">
        Back to home
      </LinkButton>
    </div>
  );
}
