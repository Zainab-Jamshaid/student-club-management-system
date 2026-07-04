package com.club.model;

import java.io.Serializable;
import java.util.Objects;

public class MembershipId implements Serializable {

    private Long studentId;
    private Long clubId;

    public MembershipId() {}

    public MembershipId(Long studentId, Long clubId) {
        this.studentId = studentId;
        this.clubId = clubId;
    }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public Long getClubId() { return clubId; }
    public void setClubId(Long clubId) { this.clubId = clubId; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof MembershipId)) return false;
        MembershipId that = (MembershipId) o;
        return Objects.equals(studentId, that.studentId) &&
               Objects.equals(clubId, that.clubId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(studentId, clubId);
    }
}