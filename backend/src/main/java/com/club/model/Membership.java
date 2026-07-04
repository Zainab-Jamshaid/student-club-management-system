package com.club.model;

import jakarta.persistence.*;

@Entity
@Table(name = "membership")
@IdClass(MembershipId.class)
public class Membership {

    @Id
    @Column(name = "student_id")
    private Long studentId;

    @Id
    @Column(name = "club_id")
    private Long clubId;

    // 🔥 Student relation (EAGER for safety)
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_id", insertable = false, updatable = false)
    private Student student;

    // 🔥 Club relation (EAGER for safety)
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "club_id", insertable = false, updatable = false)
    private Club club;

    // getters setters
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public Long getClubId() { return clubId; }
    public void setClubId(Long clubId) { this.clubId = clubId; }

    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }

    public Club getClub() { return club; }
    public void setClub(Club club) { this.club = club; }
}