import React, { useState, useEffect } from "react";
import { getArchivedNotes } from "@/services/NoteApiService";
import { NoteCard } from "@/components/NoteCard";

interface Note {
  id: number;
  title: string;
  content: string;
  isArchived: boolean;
}

interface ArchivedNotesDisplayProps {
    onActionCompleted: () => void;
}

export function ArchivedNotesDisplay({ onActionCompleted }: ArchivedNotesDisplayProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loadingList, setLoadingList] = useState<boolean>(true);

  const fetchNotes = async () => {
    setLoadingList(true);
    try {
      const data: Note[] = await getArchivedNotes();
      setNotes(data);
    } catch (error) {
      console.error("Error loading the note list:", error);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [onActionCompleted]);

  return (
    <div className="flex flex-col gap-8">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loadingList && (
          <p className="col-span-full text-center text-gray-500">
            Loading notes...
          </p>
        )}

        {!loadingList && notes.length === 0 && (
          <p className="col-span-full text-center text-gray-500">
            No archived notes found. Archive one!
          </p>
        )}

        {notes.map((note) => (
          <NoteCard key={note.id} note={note} onActionCompleted={onActionCompleted} />
        ))}
      </div>
    </div>
  );
}