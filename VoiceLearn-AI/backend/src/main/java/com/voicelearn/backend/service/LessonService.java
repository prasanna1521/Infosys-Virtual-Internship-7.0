package com.voicelearn.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.voicelearn.backend.entity.Lesson;
import com.voicelearn.backend.repository.LessonRepository;

@Service
public class LessonService {

    @Autowired
    private LessonRepository lessonRepository;

    // Get all lessons
    public List<Lesson> getAllLessons() {
        return lessonRepository.findAll();
    }

    // Save a lesson
    public Lesson saveLesson(Lesson lesson) {
        return lessonRepository.save(lesson);
    }

    // Get lesson by ID
    public Lesson getLessonById(Long id) {
        return lessonRepository.findById(id).orElse(null);
    }

    // Delete lesson
    public void deleteLesson(Long id) {
        lessonRepository.deleteById(id);
    }
}