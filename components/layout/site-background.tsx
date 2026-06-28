export function SiteBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -left-32 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,var(--brand-from),transparent_65%)] opacity-25 blur-3xl animate-aurora" />
      <div className="absolute -right-32 top-10 size-[30rem] rounded-full bg-[radial-gradient(circle,var(--brand-to),transparent_65%)] opacity-20 blur-3xl animate-aurora [animation-delay:-6s]" />
      <div className="absolute bottom-[-12rem] left-1/3 size-[36rem] rounded-full bg-[radial-gradient(circle,var(--brand-via),transparent_70%)] opacity-15 blur-3xl animate-aurora [animation-delay:-11s]" />
    </div>
  );
}
