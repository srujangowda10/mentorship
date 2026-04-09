package com.mentor.platform.dto;

import lombok.Data;

@Data
public class CodeSyncMessage {
    private String sessionId;
    private String userId;
    private String language;
    private String code;
    private long clientTimestamp;
}

