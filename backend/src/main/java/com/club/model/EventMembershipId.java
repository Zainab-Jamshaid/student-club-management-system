package com.club.model;

import java.io.Serializable;
import java.util.Objects;

public class EventMembershipId implements Serializable {

    private Long studentId;
    private Long eventId;

    public EventMembershipId() {}

    public EventMembershipId(Long studentId, Long eventId) {
        this.studentId = studentId;
        this.eventId = eventId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof EventMembershipId)) return false;
        EventMembershipId that = (EventMembershipId) o;
        return Objects.equals(studentId, that.studentId) &&
               Objects.equals(eventId, that.eventId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(studentId, eventId);
    }
}