package com.neolearn.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.neolearn.backend.entity.Lesson;
import com.neolearn.backend.repository.LessonRepository;

@Service
public class LessonService {

    @Autowired
    private LessonRepository lessonRepository;


    // GET ALL LESSONS
    @Transactional(readOnly = true)
    public List<Lesson> getAllLessons() {

        List<Lesson> lessons = lessonRepository.findAll();

        System.out.println("================================");
        System.out.println("Total Lessons From Database: " + lessons.size());
        System.out.println("================================");

        for (Lesson lesson : lessons) {

            System.out.println(
                lesson.getId() + 
                " ---> " + 
                lesson.getTitle()
            );

        }

        System.out.println("================================");

        return lessons;
    }


    // GET LESSON BY ID
    public Lesson getLessonById(Long id) {

        return lessonRepository
                .findById(id)
                .orElse(null);

    }


    // SAVE LESSON
    public Lesson saveLesson(Lesson lesson) {

        return lessonRepository.save(lesson);

    }

}