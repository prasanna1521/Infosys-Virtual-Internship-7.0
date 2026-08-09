package com.neolearn.backend.config;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.neolearn.backend.entity.Lesson;
import com.neolearn.backend.repository.LessonRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;

import java.io.InputStream;

@Configuration
public class DataLoader implements CommandLineRunner {

    private final LessonRepository lessonRepository;

    public DataLoader(LessonRepository lessonRepository) {
        this.lessonRepository = lessonRepository;
    }

    @Override
    public void run(String... args) throws Exception {

        // Clear old data if required
        if (lessonRepository.count() > 0) {
            System.out.println("Lessons already loaded");
            return;
        }

        ObjectMapper mapper = new ObjectMapper();

        InputStream inputStream =
                new ClassPathResource("lessons.json").getInputStream();

        JsonNode lessonsArray = mapper.readTree(inputStream);

        for (JsonNode lessonNode : lessonsArray) {

            Lesson lesson = new Lesson();

            // Reading basic columns
            lesson.setTitle(
                    lessonNode.get("title").asText()
            );

            lesson.setLevel(
                    lessonNode.get("level").asText()
            );

            lesson.setXp(
                    lessonNode.get("xp").asInt()
            );

            // Store complete JSON
            lesson.setLessonData(
                    lessonNode.toString()
            );

            lessonRepository.save(lesson);
        }

        System.out.println(
                "✅ Loaded " + lessonsArray.size() + " lessons into database"
        );
    }
}