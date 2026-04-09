package com.mentor.platform.dto;

import lombok.Data;

@Data
public class ChatWsMessage {
    private String sessionId;
    private String senderId;
    private String message;
}

