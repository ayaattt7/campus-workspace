export default function PageHeading({ title, text }) {
  return (
    <div className="my-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-slate-600">{text}</p>
    </div>
  );
}
