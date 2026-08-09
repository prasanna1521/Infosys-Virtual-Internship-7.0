package com.neolearn.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.neolearn.backend.entity.Lesson;
import com.neolearn.backend.service.LessonService;

@RestController
@RequestMapping("/api/lessons")
@CrossOrigin(origins = "http://localhost:5173")
public class LessonController {

    @Autowired
    private LessonService lessonService;

    // GET ALL LESSONS
    @GetMapping
    public List<Lesson> getAllLessons() {
        return lessonService.getAllLessons();
    }

    // GET LESSON BY ID
    @GetMapping("/{id}")
    public Lesson getLessonById(@PathVariable Long id) {
        return lessonService.getLessonById(id);
    }

    // SAVE LESSON
    @PostMapping
    public Lesson addLesson(@RequestBody Lesson lesson) {
        return lessonService.saveLesson(lesson);
    }
}