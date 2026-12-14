export function Alert({ variant, ...p }) {
  const color = variant === "destructive" ? "border-red-300 bg-red-50 text-red-800" : "border-teal-300 bg-teal-50 text-teal-900";
  return <div role="alert" className={`rounded-md border p-3 ${color}`} {...p} />;
}
export const AlertDescription = (p) => <p className="text-sm" {...p} />;
