package com.mentor.platform.service;

import com.mentor.platform.domain.ChatMessage;
import com.mentor.platform.dto.ChatWsMessage;
import com.mentor.platform.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ChatService {
    private final MessageRepository messageRepository;

    public ChatWsMessage save(ChatWsMessage payload) {
        ChatMessage message = new ChatMessage();
        message.setSessionId(UUID.fromString(payload.getSessionId()));
        message.setSenderId(UUID.fromString(payload.getSenderId()));
        message.setMessage(payload.getMessage());
        message.setCreatedAt(Instant.now());
        messageRepository.save(message);
        return payload;
    }

    public List<ChatMessage> findBySessionId(UUID sessionId) {
        return messageRepository.findBySessionIdOrderByCreatedAtAsc(sessionId);
    }
}
