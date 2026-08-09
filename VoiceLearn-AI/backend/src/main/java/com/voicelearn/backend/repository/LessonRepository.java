package com.voicelearn.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.voicelearn.backend.entity.Lesson;

@Repository
public interface LessonRepository extends JpaRepository<Lesson, Long> {

    @Query(value = "SELECT * FROM lessons ORDER BY id ASC", nativeQuery = true)
    List<Lesson> getAllLessonsDirect();

}