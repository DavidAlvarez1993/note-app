import React, { useState } from "react";
import { toggleArchive, deleteNote } from "../services/NoteApiService";
import { Trash2, Archive, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Note {
  id: number;
  title: string;
  content: string;
  isArchived: boolean;
}

interface NoteCardProps {
  note: Note;
  onActionCompleted: () => void;
}

export function NoteCard({ note, onActionCompleted }: NoteCardProps) {
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [isArchiving, setIsArchiving] = useState<boolean>(false);

  const handleToggleArchive = async () => {
    setIsArchiving(true);
    const newArchiveStatus = !note.isArchived;

    try {
      await toggleArchive(note.id, newArchiveStatus);
      onActionCompleted();
    } catch (error) {
      console.error("Error toggling archive status:", error);
    } finally {
      setIsArchiving(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteNote(note.id);
      onActionCompleted();
    } catch (error) {
      console.error("Error deleting note:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const ArchiveButtonIcon = note.isArchived ? RotateCcw : Archive;
  const archiveButtonText = note.isArchived ? "Unarchive" : "Archive";

  return (
    <Card className="flex flex-col justify-between h-full transition hover:shadow-xl">
      <CardHeader>
        <CardTitle>{note.title}</CardTitle>
      </CardHeader>
      <CardContent className="grow">
        <p className="text-sm text-muted-foreground whitespace-pre-wrap">
          {note.content}
        </p>
      </CardContent>

      <div className="p-4 pt-0 flex justify-end space-x-2">
        <Button
          variant="outline"
          size="icon"
          onClick={handleToggleArchive}
          disabled={isArchiving || isDeleting}
        >
          {isArchiving ? (
            <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
          ) : (
            <ArchiveButtonIcon className="h-4 w-4" />
          )}
          <span className="sr-only">{archiveButtonText}</span>
        </Button>

        <Button
          variant="destructive"
          size="icon"
          onClick={handleDelete}
          disabled={isDeleting || isArchiving}
        >
          {isDeleting ? (
            <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
          ) : (
            <Trash2 className="h-4 w-4" />
          )}
          <span className="sr-only">Delete</span>
        </Button>
      </div>
    </Card>
  );
}
