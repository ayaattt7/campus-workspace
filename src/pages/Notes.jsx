import { useState } from "react";
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "@/firebase";
import { useAuth } from "@/context/AuthContext";
import useNotes from "@/hooks/useNotes";
import NoteForm from "@/components/NoteForm";
import NoteItem from "@/components/NoteItem";
import PageHeading from "@/components/PageHeading";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Notes() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);
  const [editNote, setEditNote] = useState(null);
  const [message, setMessage] = useState("");

  async function saveNote(title, content) {
    try {
      if (editNote) {
        await updateDoc(doc(db, "notes", editNote.id), { title, content });
        setEditNote(null);
        setMessage("Note updated.");
      } else {
        await addDoc(collection(db, "notes"), { title, content, userId: user.uid, createdAt: serverTimestamp() });
        setMessage("Note added.");
      }
      return true;
    } catch {
      setMessage("Could not save the note.");
      return false;
    }
  }

  async function deleteNote(id) {
    if (!window.confirm("Delete this note?")) return;
    try {
      await deleteDoc(doc(db, "notes", id));
      if (editNote?.id === id) setEditNote(null);
      setMessage("Note deleted.");
    } catch {
      setMessage("Could not delete the note.");
    }
  }

  return (
    <>
      <PageHeading title="My Notes" text="Only you can see these." />
      {(error || message) && (
        <div className="mb-3"><Alert variant={error ? "destructive" : "default"}><AlertDescription>{error || message}</AlertDescription></Alert></div>
      )}
      <NoteForm key={editNote?.id || "new"} editNote={editNote} onSave={saveNote} onCancel={() => setEditNote(null)} />
      {loading && <p>Loading notes...</p>}
      {!loading && notes.length === 0 && <p>No notes yet. Add your first one above.</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        {notes.map((note) => (
          <NoteItem key={note.id} note={note} onEdit={setEditNote} onDelete={deleteNote} />
        ))}
      </div>
    </>
  );
}
