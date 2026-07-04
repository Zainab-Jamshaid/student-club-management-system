package com.club.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import com.club.model.Membership;
import com.club.model.MembershipId;

import java.util.List;

public interface MembershipRepository extends JpaRepository<Membership, MembershipId> {

    // 🔥 NORMAL
    List<Membership> findByStudentId(Long studentId);

    boolean existsByStudentIdAndClubId(Long studentId, Long clubId);

    // 🔥 FINAL FIX (NO NULL, NO CRASH)
    @Query("SELECT m FROM Membership m JOIN FETCH m.club JOIN FETCH m.student WHERE m.studentId = :id")
    List<Membership> findFullByStudentId(Long id);
}