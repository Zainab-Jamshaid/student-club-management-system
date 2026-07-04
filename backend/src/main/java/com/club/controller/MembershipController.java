package com.club.controller;

import com.club.model.Membership;
import com.club.service.MembershipService;
import com.club.dto.MembershipDTO;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/membership")
public class MembershipController {

    @Autowired
    private MembershipService service;

    // 🔥 JOIN CLUB
    @PostMapping
    public String join(@RequestBody Membership m) {
        return service.join(m);
    }

    // 🔥 GET MY CLUBS (NO NULL, FULL DATA)
    @GetMapping("/{studentId}")
    public List<MembershipDTO> get(@PathVariable Long studentId) {

        return service.get(studentId).stream()
                .map(m -> new MembershipDTO(
                        m.getStudentId(),
                        m.getStudent().getName(),
                        m.getStudent().getEmail(),
                        m.getClubId(),
                        m.getClub().getName()
                ))
                .collect(Collectors.toList());
    }

    // 🔥 LEAVE CLUB
    @DeleteMapping
    public String leave(@RequestBody Membership m) {
        return service.leave(m);
    }
}