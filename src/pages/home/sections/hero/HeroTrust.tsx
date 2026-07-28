export function HeroTrust({
  message,
  microcopy
}: {
  message: string;
  microcopy?: string;
}) {
  return (
    <div data-hero-intro className="mt-6 border-l-2 border-brand pl-4">
      <p className="text-sm font-medium text-foreground">{message}</p>
      {microcopy && <p className="mt-1 text-sm text-muted-foreground">{microcopy}</p>}
    </div>
  );
}
