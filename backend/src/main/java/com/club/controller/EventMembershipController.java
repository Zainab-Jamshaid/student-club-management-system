package com.club.controller;

import com.club.model.EventMembership;
import com.club.dto.EventMembershipDTO;
import com.club.service.EventMembershipService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/event-membership")
public class EventMembershipController {

    @Autowired
    private EventMembershipService service;

    @PostMapping
    public String join(@RequestBody EventMembership em) {
        return service.join(em);
    }

    @GetMapping("/{studentId}")
    public List<EventMembershipDTO> get(@PathVariable Long studentId) {

        return service.get(studentId).stream()
                .map(em -> new EventMembershipDTO(
                        em.getEventId(),
                        em.getEvent().getName(),
                        em.getEvent().getDate()
                ))
                .collect(Collectors.toList());
    }

    @DeleteMapping
    public String leave(@RequestBody EventMembership em) {
        return service.leave(em);
    }
}