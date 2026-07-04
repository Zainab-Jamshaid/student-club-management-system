package com.club.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.club.model.EventMembership;
import com.club.model.EventMembershipId;

import java.util.List;

public interface EventMembershipRepository
        extends JpaRepository<EventMembership, EventMembershipId> {

    List<EventMembership> findByStudentId(Long studentId);

    boolean existsByStudentIdAndEventId(Long studentId, Long eventId);
}