export function Label({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <p className="label">
      <span aria-hidden="true">{number}</span>{children}
    </p>
  );
}
