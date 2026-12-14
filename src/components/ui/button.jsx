export function Button({ variant = "default", className = "", ...props }) {
  const styles = {
    default: "bg-teal-800 text-white hover:bg-teal-700",
    outline: "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100",
    destructive: "bg-red-700 text-white hover:bg-red-600",
  };
  return <button className={`rounded-md px-4 py-2 text-sm disabled:opacity-50 ${styles[variant]} ${className}`} {...props} />;
}
