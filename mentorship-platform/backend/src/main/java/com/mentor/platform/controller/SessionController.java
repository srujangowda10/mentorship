package com.mentor.platform.controller;

import com.mentor.platform.dto.SessionResponse;
import com.mentor.platform.service.SessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/sessions")
@RequiredArgsConstructor
public class SessionController {
    private final SessionService sessionService;

    @PostMapping("/create")
    public ResponseEntity<SessionResponse> createSession(Authentication auth) {
        return ResponseEntity.ok(sessionService.createSession(auth.getName()));
    }

    @PostMapping("/join")
    public ResponseEntity<SessionResponse> joinSession(@RequestBody Map<String, String> body, Authentication auth) {
        UUID sessionId = UUID.fromString(body.get("sessionId"));
        return ResponseEntity.ok(sessionService.joinSession(sessionId, auth.getName()));
    }

    @PostMapping("/end")
    public ResponseEntity<SessionResponse> endSession(@RequestBody Map<String, String> body, Authentication auth) {
        UUID sessionId = UUID.fromString(body.get("sessionId"));
        return ResponseEntity.ok(sessionService.endSession(sessionId, auth.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<SessionResponse> getSession(@PathVariable UUID id) {
        return ResponseEntity.ok(sessionService.getSession(id));
    }
}

