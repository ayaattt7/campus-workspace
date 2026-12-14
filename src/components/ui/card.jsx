export const Card = ({ className = "", ...p }) => <div className={`rounded-lg border border-slate-200 bg-white ${className}`} {...p} />;
export const CardHeader = (p) => <div className="p-4 pb-2" {...p} />;
export const CardTitle = (p) => <h2 className="font-semibold break-words" {...p} />;
export const CardContent = ({ className = "", ...p }) => <div className={`p-4 pt-2 ${className}`} {...p} />;
