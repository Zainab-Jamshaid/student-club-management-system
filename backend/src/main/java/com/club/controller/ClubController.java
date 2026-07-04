package com.club.controller;

import com.club.model.Club;
import com.club.service.ClubService;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.security.Key;
import java.util.List;

@RestController
@RequestMapping("/clubs")
public class ClubController {

    @Autowired
    private ClubService service;

    private final String SECRET = "mysecretkeymysecretkeymysecretkey12345";
    private final Key key = Keys.hmacShaKeyFor(SECRET.getBytes());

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

    @PostMapping
    public String create(@RequestBody Club club,
                         @RequestHeader("Authorization") String token) {

        if (!"ADMIN".equals(getRoleFromToken(token))) {
            return "Access denied ❌";
        }

        return service.create(club);
    }

    @GetMapping
    public List<Club> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Club getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PutMapping("/{id}")
    public String update(@PathVariable Long id,
                         @RequestBody Club club,
                         @RequestHeader("Authorization") String token) {

        if (!"ADMIN".equals(getRoleFromToken(token))) {
            return "Access denied ❌";
        }

        return service.update(id, club);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id,
                         @RequestHeader("Authorization") String token) {

        if (!"ADMIN".equals(getRoleFromToken(token))) {
            return "Access denied ❌";
        }

        return service.delete(id);
    }
}