package com.voicelearn.backend.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.voicelearn.backend.entity.User;
import com.voicelearn.backend.repository.UserRepository;

@Service
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // Register User
    public String register(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            return "Email already exists!";
        }

        userRepository.save(user);
        return "Registration Successful!";
    }

    // Login User
    public String login(String email, String password) {

        Optional<User> user = userRepository.findByEmail(email);

        if (user.isPresent()) {

            if (user.get().getPassword().equals(password)) {
                return "Login Successful!";
            } else {
                return "Invalid Password!";
            }

        }

        return "User Not Found!";
    }
}