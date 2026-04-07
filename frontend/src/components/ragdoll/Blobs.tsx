export function Blobs() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="blob bg-primary-fixed -left-48 -top-48 h-[500px] w-[500px]" />
      <div className="blob bg-tertiary-container -right-48 top-1/4 h-[600px] w-[600px]" />
      <div className="blob bg-primary-fixed -left-24 bottom-1/4 h-[400px] w-[400px]" />
    </div>
  )
}
