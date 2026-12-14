import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function NoteForm({ editNote, onSave, onCancel }) {
  const [title, setTitle] = useState(editNote?.title || "");
  const [content, setContent] = useState(editNote?.content || "");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSaving(true);
    const ok = await onSave(title.trim(), content.trim());
    setSaving(false);
    if (ok) {
      setTitle("");
      setContent("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mb-6">
      <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <Textarea placeholder="Write your note" value={content} onChange={(e) => setContent(e.target.value)} required />
      <div className="flex gap-2">
        <Button disabled={saving}>{editNote ? "Update note" : "Add note"}</Button>
        {editNote && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}
