package com.club.service;

import com.club.model.EventMembership;
import com.club.repository.EventMembershipRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventMembershipService {

    @Autowired
    private EventMembershipRepository repo;

    public String join(EventMembership em) {

        if (repo.existsByStudentIdAndEventId(
                em.getStudentId(), em.getEventId())) {

            return "Already joined ❌";
        }

        repo.save(em);
        return "Joined event ✅";
    }

    public List<EventMembership> get(Long studentId) {
        return repo.findByStudentId(studentId);
    }

    public String leave(EventMembership em) {
        repo.delete(em);
        return "Left event ✅";
    }
}