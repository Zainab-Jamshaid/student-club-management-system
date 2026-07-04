package com.club.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.club.model.Club;

public interface ClubRepository extends JpaRepository<Club, Long> {
}