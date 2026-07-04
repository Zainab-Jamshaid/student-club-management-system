package com.club.service;

import com.club.model.Membership;
import com.club.repository.MembershipRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MembershipService {

    @Autowired
    private MembershipRepository repo;

    public String join(Membership m) {

        if (repo.existsByStudentIdAndClubId(
                m.getStudentId(), m.getClubId())) {

            return "Already joined ❌";
        }

        repo.save(m);
        return "Joined club ✅";
    }

    // 🔥 USE FULL FETCH
    public List<Membership> get(Long studentId) {
        return repo.findFullByStudentId(studentId);
    }

    public String leave(Membership m) {
        repo.delete(m);
        return "Left club ✅";
    }
}