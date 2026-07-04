package com.club.dto;

public class EventMembershipDTO {

    private Long eventId;
    private String eventName;
    private String date;

    public EventMembershipDTO(Long eventId, String eventName, String date) {
        this.eventId = eventId;
        this.eventName = eventName;
        this.date = date;
    }

    public Long getEventId() { return eventId; }
    public String getEventName() { return eventName; }
    public String getDate() { return date; }
}