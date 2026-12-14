import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/firebase";

export default function useNotes(uid) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const q = query(collection(db, "notes"), where("userId", "==", uid));
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        // newest first; a brand new note may not have server time yet
        list.sort((a, b) => (b.createdAt?.seconds ?? Infinity) - (a.createdAt?.seconds ?? Infinity));
        setNotes(list);
        setLoading(false);
      },
      () => {
        setError("Could not load notes. Check your Firestore rules.");
        setLoading(false);
      }
    );
  }, [uid]);

  return { notes, loading, error };
}
