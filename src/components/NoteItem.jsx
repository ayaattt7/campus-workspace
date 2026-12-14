import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NoteItem({ note, onEdit, onDelete }) {
  return (
    <Card>
      <CardHeader><CardTitle>{note.title}</CardTitle></CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap break-words mb-3">{note.content}</p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onEdit(note)}>Edit</Button>
          <Button variant="destructive" onClick={() => onDelete(note.id)}>Delete</Button>
        </div>
      </CardContent>
    </Card>
  );
}
