package com.club.service;

import com.club.model.Event;
import com.club.repository.EventRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventService {

    @Autowired
    private EventRepository repo;

    // CREATE
    public String create(Event event) {
        repo.save(event);
        return "Event created ✅";
    }

    // READ
    public List<Event> getAll() {
        return repo.findAll();
    }

    public Event getById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public List<Event> getByClub(Long clubId) {
        return repo.findByClubId(clubId);
    }

    // UPDATE
    public String update(Long id, Event event) {

        Event existing = repo.findById(id).orElse(null);

        if (existing == null) return "Not found ❌";

        existing.setName(event.getName());
        existing.setDescription(event.getDescription());
        existing.setDate(event.getDate());

        repo.save(existing);
        return "Updated ✅";
    }

    // DELETE
    public String delete(Long id) {
        repo.deleteById(id);
        return "Deleted ✅";
    }

    // SEARCH
    public List<Event> search(String name) {
        return repo.findByNameContainingIgnoreCase(name);
    }
}