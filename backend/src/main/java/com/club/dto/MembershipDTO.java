package com.club.dto;

public class MembershipDTO {

    private Long studentId;
    private String studentName;
    private String email;
    private Long clubId;
    private String clubName;

    public MembershipDTO(Long studentId, String studentName, String email,
                         Long clubId, String clubName) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.email = email;
        this.clubId = clubId;
        this.clubName = clubName;
    }

    public Long getStudentId() { return studentId; }
    public String getStudentName() { return studentName; }
    public String getEmail() { return email; }
    public Long getClubId() { return clubId; }
    public String getClubName() { return clubName; }
}