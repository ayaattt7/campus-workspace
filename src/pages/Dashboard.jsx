import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import useNotes from "@/hooks/useNotes";
import PageHeading from "@/components/PageHeading";
import SummaryCard from "@/components/SummaryCard";

export default function Dashboard() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);

  return (
    <>
      <PageHeading title="Welcome back" text={user.email} />
      {error && <p className="text-red-700">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <SummaryCard title="Total notes" value={loading ? "..." : notes.length} />
        <SummaryCard title="Latest note" value={notes[0]?.title || "No notes yet"} />
      </div>
      <Link to="/notes" className="inline-block mt-4 underline">Manage my notes</Link>
    </>
  );
}
