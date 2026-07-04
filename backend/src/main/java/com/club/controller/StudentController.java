package com.club.controller;

import com.club.model.Student;
import java.util.Map;
import com.club.service.StudentService;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.security.Key;
import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentService service;

    private final String SECRET = "mysecretkeymysecretkeymysecretkey12345";
    private final Key key = Keys.hmacShaKeyFor(SECRET.getBytes());

    // 🔐 GET ROLE FROM JWT
    private String getRoleFromToken(String token) {
        if (token == null || !token.startsWith("Bearer ")) return null;

        token = token.substring(7);

        Claims claims = Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();

        return claims.get("role", String.class);
    }

    // 🔥 REGISTER
    @PostMapping
    public String register(@Valid @RequestBody Student student) {
        return service.register(student);
    }

    // 🔐 LOGIN
   
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Student student) {
       return service.login(student);
    }

    // 🔁 FORGOT PASSWORD
    @PostMapping("/forgot-password")
    public String forgotPassword(@Valid @RequestBody Student student) {

        Student db = service.findByEmail(student.getEmail());

        if (db == null) return "Email not found ❌";

        if (student.getPassword() == null || student.getPassword().isEmpty()) {
            return "Password required ❌";
        }

        db.setPassword(student.getPassword());
        service.save(db);

        return "Password updated ✅";
    }

    // 📄 GET ALL
    @GetMapping
    public List<Student> getAll() {
        return service.getAll();
    }

    // 📄 GET ONE
    @GetMapping("/{id}")
    public Student getOne(@PathVariable Long id) {
        return service.getOne(id);
    }

    // ✏️ UPDATE (ADMIN ONLY)
    @PutMapping("/{id}")
    public String update(@PathVariable Long id,
                         @Valid @RequestBody Student student,
                         @RequestHeader("Authorization") String token) {

        if (!"ADMIN".equals(getRoleFromToken(token))) {
            return "Access denied ❌";
        }

        return service.update(id, student);
    }

    // 🗑 DELETE (ADMIN ONLY)
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id,
                         @RequestHeader("Authorization") String token) {

        if (!"ADMIN".equals(getRoleFromToken(token))) {
            return "Access denied ❌";
        }

        return service.delete(id);
    }

    // 🔍 SEARCH
    @GetMapping("/search/{name}")
    public List<Student> search(@PathVariable String name) {
        return service.search(name);
    }
}