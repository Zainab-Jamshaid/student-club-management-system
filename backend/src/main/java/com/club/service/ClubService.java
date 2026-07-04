package com.club.service;

import com.club.model.Club;
import com.club.repository.ClubRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClubService {

    @Autowired
    private ClubRepository repo;

    public String create(Club club) {
        repo.save(club);
        return "Club created ✅";
    }

    public List<Club> getAll() {
        return repo.findAll();
    }

    public Club getById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public String update(Long id, Club club) {

        Club existing = repo.findById(id).orElse(null);

        if (existing == null) return "Not found ❌";

        existing.setName(club.getName());
        existing.setDescription(club.getDescription());

        repo.save(existing);
        return "Updated ✅";
    }

    public String delete(Long id) {
        repo.deleteById(id);
        return "Deleted ✅";
    }
}