package com.example.projectbackend.repository;

import com.example.projectbackend.model.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NoteRepository extends JpaRepository<Note, Long> {
    
    List<Note> findByIsArchived(boolean isArchived);
}