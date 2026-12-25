export function Ltr({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <bdi dir="ltr" className={`ltr-isolate ${className ?? ""}`}>
      {children}
    </bdi>
  );
}
