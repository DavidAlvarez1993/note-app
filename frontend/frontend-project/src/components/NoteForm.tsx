import React, { useState } from "react";
import { createNote, updateNote } from "../services/NoteApiService";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface NewNote {
  title: string;
  content: string;
}

interface Note extends NewNote {
  id: number;
  isArchived: boolean;
}
interface NoteFormProps {
  onNoteCompleted: () => void;
  initialNote?: Note;
  onCancel?: () => void;
}

export function NoteForm({
  onNoteCompleted,
  initialNote,
  onCancel,
}: NoteFormProps) {
  const [title, setTitle] = useState<string>(initialNote?.title || "");
  const [content, setContent] = useState<string>(initialNote?.content || "");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const isEditing = !!initialNote;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsLoading(true);

    const dataToSend: NewNote = {
      title: title.trim(),
      content: content.trim(),
    };

    try {
      if (isEditing && initialNote?.id) {
        await updateNote(initialNote.id, dataToSend);
      } else {
        await createNote(dataToSend);
      }
      
      if (!isEditing) {
        setTitle("");
        setContent("");
      }

      onNoteCompleted();
    } catch (error) {
      console.error(
        isEditing ? "Error updating note:" : "Error creating note:",
        error,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          placeholder="Note Title (Required)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isLoading}
          className="w-full text-lg font-semibold"
        />
        <Textarea
          placeholder="Write your note content here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isLoading}
          rows={3}
          className="w-full resize-none"
        />
        <Button
          type="submit"
          disabled={!title.trim() || isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2"
        >
          {isLoading ? "Saving..." : "Create Note"}
        </Button>
      </form>
    </div>
  );
}
