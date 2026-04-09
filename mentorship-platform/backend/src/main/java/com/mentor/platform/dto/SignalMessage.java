package com.mentor.platform.dto;

import lombok.Data;

@Data
public class SignalMessage {
    private String sessionId;
    private String fromUserId;
    private String toUserId;
    private String type;
    private String payload;
}
