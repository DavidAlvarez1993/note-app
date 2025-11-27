package com.example.projectbackend.service;

import org.springframework.stereotype.Service;
import com.example.projectbackend.repository.NoteRepository;
import com.example.projectbackend.model.entity.Note;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;

@Service
public class NoteService {

    @Autowired
    private NoteRepository noteRepository;

    public Note createNote(Note note) {
        note.setArchived(false);
        return noteRepository.save(note);
    }

    public List<Note> getActiveNotes() {
        return noteRepository.findByIsArchived(false);
    }

    public List<Note> getArchivedNotes() {
        return noteRepository.findByIsArchived(true);
    }

    public Optional<Note> toggleArchive(Long id, boolean archive) {
        return noteRepository.findById(id).map(note -> {
            note.setArchived(archive);
            return noteRepository.save(note);
        });
    }

    public Optional<Note> updateNote(Long id, Note noteDetails) {
        return noteRepository.findById(id).map(existingNote -> {
            existingNote.setTitle(noteDetails.getTitle());
            existingNote.setContent(noteDetails.getContent());
            return noteRepository.save(existingNote);
        });
    }

    public void deleteNote(Long id) {
        noteRepository.deleteById(id);
    }
}
