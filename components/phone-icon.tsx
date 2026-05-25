export function PhoneIcon({ className = "size-6" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`bg-primary ${className}`}
      style={{
        WebkitMask: "url(/phone-call.svg) no-repeat center / contain",
        mask: "url(/phone-call.svg) no-repeat center / contain",
      }}
    />
  );
}
