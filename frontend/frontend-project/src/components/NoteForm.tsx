import React, { useState } from "react";
import { createNote } from "../services/NoteApiService";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface NewNote {
  title: string;
  content: string;
}

interface NoteFormProps {
  onNoteCreated: () => void;
}

export function NoteForm({ onNoteCreated }: NoteFormProps) {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsLoading(true);

    const newNote: NewNote = {
      title: title.trim(),
      content: content.trim(),
    };

    try {
      await createNote(newNote);

      setTitle("");
      setContent("");

      onNoteCreated();
    } catch (error) {
      console.error("Error creating note:", error);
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