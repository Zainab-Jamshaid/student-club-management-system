package com.club.model;

import jakarta.persistence.*;

@Entity
@Table(name = "event_membership")
@IdClass(EventMembershipId.class)
public class EventMembership {

    @Id
    @Column(name = "student_id")
    private Long studentId;

    @Id
    @Column(name = "event_id")
    private Long eventId;

    // 🔥 relation for event details
    @ManyToOne
    @JoinColumn(name = "event_id", insertable = false, updatable = false)
    private Event event;

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public Long getEventId() { return eventId; }
    public void setEventId(Long eventId) { this.eventId = eventId; }

    public Event getEvent() { return event; }
    public void setEvent(Event event) { this.event = event; }
}