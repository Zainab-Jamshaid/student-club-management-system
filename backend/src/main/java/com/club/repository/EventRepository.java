package com.club.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.club.model.Event;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {

    List<Event> findByClubId(Long clubId);
    List<Event> findByNameContainingIgnoreCase(String name);
}