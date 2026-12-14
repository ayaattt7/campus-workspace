import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  ["Verified students only", "Sign up with your ac.bd email and verify it."],
  ["Private notes", "Only you can read, edit or delete your notes."],
  ["Saved in the cloud", "Open your notes from any device."],
];

export default function Home() {
  return (
    <>
      <section className="grid gap-10 md:grid-cols-2 items-center py-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-teal-950">
            Your notes, on campus and off
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            A private workspace for students with an ac.bd email.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/login"><Button>Sign in</Button></Link>
            <Link to="/register"><Button variant="outline">Create account</Button></Link>
          </div>
        </div>
        <div className="rotate-2 rounded-xl border border-amber-200 bg-amber-50 p-6 shadow-lg">
          <h2 className="font-semibold mb-3">This week</h2>
          {["Submit mini project", "Revise React hooks", "Read Firestore rules"].map((item) => (
            <p key={item} className="border-b border-amber-200 py-3">{item}</p>
          ))}
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {features.map(([title, text]) => (
          <Card key={title}>
            <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
            <CardContent className="text-sm text-slate-600">{text}</CardContent>
          </Card>
        ))}
      </section>
    </>
  );
}
