package com.voicelearn.backend.config;

import java.io.InputStream;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.voicelearn.backend.entity.Lesson;
import com.voicelearn.backend.repository.LessonRepository;

@Configuration
public class DataLoader implements CommandLineRunner {

    private final LessonRepository lessonRepository;

    public DataLoader(LessonRepository lessonRepository) {
        this.lessonRepository = lessonRepository;
    }

    @Override
public void run(String... args) throws Exception {

    System.out.println("========== DataLoader Started ==========");

    System.out.println("Current lesson count: " + lessonRepository.count());

    if (lessonRepository.count() > 0) {
        System.out.println("Lessons already loaded.");
        return;
    }

    ClassPathResource resource = new ClassPathResource("lessons.json");
    System.out.println("File exists: " + resource.exists());

    InputStream inputStream = resource.getInputStream();

    ObjectMapper mapper = new ObjectMapper();
    JsonNode lessonsArray = mapper.readTree(inputStream);

    System.out.println("Lessons found in JSON: " + lessonsArray.size());

    for (JsonNode lessonNode : lessonsArray) {

        Lesson lesson = new Lesson();

        lesson.setTitle(lessonNode.get("title").asText());
        lesson.setLevel(lessonNode.get("level").asText());
        lesson.setXp(lessonNode.get("xp").asInt());
        lesson.setLessonData(lessonNode.toString());

        lessonRepository.save(lesson);
    }

    System.out.println("Final lesson count: " + lessonRepository.count());
    System.out.println("========== DataLoader Finished ==========");
}
}