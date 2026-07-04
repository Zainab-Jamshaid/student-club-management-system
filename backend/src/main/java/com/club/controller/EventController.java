package com.club.controller;

import com.club.model.Event;
import com.club.service.EventService;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.security.Key;
import java.util.List;

@RestController
@RequestMapping("/events")
public class EventController {

    @Autowired
    private EventService service;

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
    public String create(@RequestBody Event event,
                         @RequestHeader("Authorization") String token) {

        if (!"ADMIN".equals(getRoleFromToken(token))) {
            return "Access denied ❌";
        }

        return service.create(event);
    }

    @GetMapping
    public List<Event> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Event getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping("/club/{clubId}")
    public List<Event> getByClub(@PathVariable Long clubId) {
        return service.getByClub(clubId);
    }

    @PutMapping("/{id}")
    public String update(@PathVariable Long id,
                         @RequestBody Event event,
                         @RequestHeader("Authorization") String token) {

        if (!"ADMIN".equals(getRoleFromToken(token))) {
            return "Access denied ❌";
        }

        return service.update(id, event);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id,
                         @RequestHeader("Authorization") String token) {

        if (!"ADMIN".equals(getRoleFromToken(token))) {
            return "Access denied ❌";
        }

        return service.delete(id);
    }

    @GetMapping("/search/{name}")
    public List<Event> search(@PathVariable String name) {
        return service.search(name);
    }
}