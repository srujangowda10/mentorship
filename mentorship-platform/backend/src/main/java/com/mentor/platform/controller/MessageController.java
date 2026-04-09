package com.mentor.platform.controller;

import com.mentor.platform.domain.ChatMessage;
import com.mentor.platform.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {
    private final ChatService chatService;

    @GetMapping("/{sessionId}")
    public ResponseEntity<List<ChatMessage>> listBySession(@PathVariable UUID sessionId) {
        return ResponseEntity.ok(chatService.findBySessionId(sessionId));
    }
}
