package com.mentor.platform.dto;

import com.mentor.platform.domain.SessionStatus;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.Instant;
import java.util.UUID;

@Data
@AllArgsConstructor
public class SessionResponse {
    private UUID id;
    private UUID mentorId;
    private UUID studentId;
    private SessionStatus status;
    private Instant createdAt;
}

