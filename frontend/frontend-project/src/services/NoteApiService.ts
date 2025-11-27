// Type for the object sent in POST/PUT requests (only editable fields)
interface NewNote {
  title: string;
  content: string;
}

// Type for the object received as a response from the Backend (includes ID and status)
interface Note extends NewNote {
  id: number;
  isArchived: boolean;
  // In Phase 2, we would add: tags?: string[];
}

// -------------------------------------------------------------
// 2. Configuration Base
// -------------------------------------------------------------

const BASE_URL: string = "http://localhost:8080/api/notes";

// -------------------------------------------------------------
// 3. CRUD and Logic Functions (Data Service)
// -------------------------------------------------------------

/**
 * Creates a new note.
 * @param note - Object with {title, content}.
 * @returns The created note, including ID and status.
 */
export async function createNote(note: NewNote): Promise<Note> {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(note),
  });

  if (!response.ok) {
    // Basic error handling
    throw new Error(`Error creating note: ${response.statusText}`);
  }

  // Cast the JSON response to the Note type
  return await response.json() as Note;
}

/**
 * Gets all non-archived (active) notes.
 * @returns List of active notes.
 */
export async function getActiveNotes(): Promise<Note[]> {
  const response = await fetch(`${BASE_URL}/active`);

  if (!response.ok) {
    throw new Error("Error listing active notes.");
  }

  return await response.json() as Note[];
}

/**
 * Gets all archived notes.
 * @returns List of archived notes.
 */
export async function getArchivedNotes(): Promise<Note[]> {
  const response = await fetch(`${BASE_URL}/archived`);

  if (!response.ok) {
    throw new Error("Error listing archived notes.");
  }

  return await response.json() as Note[];
}

/**
 * Updates the title and content of an existing note.
 * @param id - ID of the note to update.
 * @param updatedNote - Object with {title, content}.
 * @returns The updated note.
 */
export async function updateNote(
  id: number,
  updatedNote: NewNote,
): Promise<Note> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedNote),
  });

  if (!response.ok) {
    throw new Error(`Error editing note with ID ${id}.`);
  }

  return await response.json() as Note;
}

/**
 * Toggles the archive status of a note.
 * @param id - ID of the note.
 * @param archive - true to archive, false to unarchive.
 * @returns The updated note.
 */
export async function toggleArchive(
  id: number,
  archive: boolean,
): Promise<Note> {
  const response = await fetch(`${BASE_URL}/${id}/archive?archive=${archive}`, {
    method: "PUT",
  });

  if (!response.ok) {
    throw new Error(`Error changing archive status for note with ID ${id}.`);
  }

  return await response.json() as Note;
}

/**
 * Deletes a note permanently.
 * @param id - ID of the note to delete.
 */
export async function deleteNote(id: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Error deleting note with ID ${id}.`);
  }

  // DELETE returns 204 No Content, no body is expected
}
