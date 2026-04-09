package com.mentor.platform.controller;

import com.mentor.platform.dto.ChatWsMessage;
import com.mentor.platform.dto.CodeSyncMessage;
import com.mentor.platform.dto.SignalMessage;
import com.mentor.platform.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
public class RealtimeController {
    private final SimpMessagingTemplate messagingTemplate;
    private final ChatService chatService;

    @MessageMapping("/code")
    public void syncCode(@Payload CodeSyncMessage payload) {
        String destination = "/topic/session/" + payload.getSessionId() + "/code";
        messagingTemplate.convertAndSend(destination, payload);
    }

    @MessageMapping("/chat")
    public void chat(@Payload ChatWsMessage payload) {
        ChatWsMessage saved = chatService.save(payload);
        String destination = "/topic/session/" + payload.getSessionId() + "/chat";
        messagingTemplate.convertAndSend(destination, saved);
    }

    @MessageMapping("/signal")
    public void signal(@Payload SignalMessage payload) {
        String destination = "/topic/session/" + payload.getSessionId() + "/signal";
        messagingTemplate.convertAndSend(destination, payload);
    }
}

