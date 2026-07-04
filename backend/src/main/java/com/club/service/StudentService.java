package com.club.service;
import java.util.UUID;
import com.club.model.Student;
import com.club.repository.StudentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;

import java.security.Key;
import java.util.Date;
import java.util.List;
import java.util.Map;
@Service
public class StudentService {

    @Autowired
    private StudentRepository repo;

    @Autowired
    private PasswordEncoder encoder;

    private final String SECRET = "mysecretkeymysecretkeymysecretkey12345";
    private final Key key = Keys.hmacShaKeyFor(SECRET.getBytes());

    // 🔥 REGISTER
    public String register(Student student) {

        if (student.getName() == null || student.getName().trim().isEmpty()) {
            return "Name is required ❌";
        }

        if (student.getFatherName() == null || student.getFatherName().trim().isEmpty()) {
            return "Father name is required ❌";
        }

        if (student.getEmail() == null || student.getEmail().trim().isEmpty()) {
            return "Email is required ❌";
        }

        if (student.getPassword() == null || student.getPassword().isEmpty()) {
            return "Password is required ❌";
        }

        // Trim
        student.setName(student.getName().trim());
        student.setEmail(student.getEmail().trim());
        student.setFatherName(student.getFatherName().trim());

        // Duplicate check
        if (repo.existsByEmail(student.getEmail())) {
            return "Email already exists ❌";
        }

        // Encode password
        student.setPassword(encoder.encode(student.getPassword()));

        // Default values
        student.setRole("USER");
        student.setLoginAttempts(0);
        student.setLocked(false);

        repo.save(student);

        return "Registered ✅";
    }

    // 🔐 LOGIN (FINAL FIXED)
    public Map<String, Object> login(Student student) {

        Student db = repo.findByEmail(student.getEmail().trim());

        if (db == null) {
            return Map.of("error", "User not found ❌");
        }

        if (db.isLocked()) {
            return Map.of("error", "Account locked ❌");
        }

        if (!encoder.matches(student.getPassword(), db.getPassword())) {

            db.setLoginAttempts(db.getLoginAttempts() + 1);

            if (db.getLoginAttempts() >= 3) {
                db.setLocked(true);
            }

            repo.save(db);
            return Map.of("error", "Wrong password ❌");
        }

        // ✅ correct login
        db.setLoginAttempts(0);
        repo.save(db);

        String token = Jwts.builder()
                .setSubject(db.getEmail())
                .claim("role", db.getRole())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();

        return Map.of(
        	    "token", token,
        	    "id", db.getId(),
        	    "email", db.getEmail(),
        	    "name", db.getName(),
        	    "role", db.getRole()   // ✅ ye add karo
        	);
    }

    // 🔍 FIND BY EMAIL
    public Student findByEmail(String email) {
        return repo.findByEmail(email.trim());
    }

    // 🔁 SAVE (for password reset)
    public void save(Student student) {
        student.setPassword(encoder.encode(student.getPassword()));
        student.setLoginAttempts(0);
        student.setLocked(false);
        repo.save(student);
    }

    // 📄 GET ALL
    public List<Student> getAll() {
        return repo.findAll();
    }

    // 📄 GET ONE
    public Student getOne(Long id) {
        return repo.findById(id).orElse(null);
    }

    // ✏️ UPDATE
    public String update(Long id, Student student) {

        Student existing = repo.findById(id).orElse(null);
        if (existing == null) return "Not found ❌";

        existing.setName(student.getName().trim());
        existing.setEmail(student.getEmail().trim());

        if (student.getPassword() != null && !student.getPassword().isEmpty()) {
            existing.setPassword(encoder.encode(student.getPassword()));
        }

        repo.save(existing);
        return "Updated ✅";
    }

    // 🗑 DELETE
    public String delete(Long id) {
        repo.deleteById(id);
        return "Deleted ✅";
    }

    // 🔍 SEARCH
    public List<Student> search(String name) {
        return repo.findByNameContainingIgnoreCase(name);
    }

}
