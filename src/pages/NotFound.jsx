import { Link } from "react-router-dom";

export default function NotFound() {
  return <p className="mt-6">Page not found. <Link to="/" className="underline">Go home</Link></p>;
}
