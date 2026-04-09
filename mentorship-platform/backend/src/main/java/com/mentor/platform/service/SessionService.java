package com.mentor.platform.service;

import com.mentor.platform.domain.MentorshipSession;
import com.mentor.platform.domain.Role;
import com.mentor.platform.domain.SessionStatus;
import com.mentor.platform.domain.User;
import com.mentor.platform.dto.SessionResponse;
import com.mentor.platform.repository.SessionRepository;
import com.mentor.platform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SessionService {
    private final SessionRepository sessionRepository;
    private final UserRepository userRepository;

    public SessionResponse createSession(String mentorEmail) {
        User mentor = userRepository.findByEmail(mentorEmail)
                .orElseThrow(() -> new IllegalArgumentException("Mentor not found"));

        if (mentor.getRole() != Role.MENTOR) {
            throw new IllegalArgumentException("Only mentor can create a session");
        }

        MentorshipSession session = new MentorshipSession();
        session.setMentorId(mentor.getId());
        session.setStatus(SessionStatus.CREATED);
        session.setCreatedAt(Instant.now());
        MentorshipSession saved = sessionRepository.save(session);
        return toResponse(saved);
    }

    public SessionResponse joinSession(UUID sessionId, String studentEmail) {
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));
        if (student.getRole() != Role.STUDENT) {
            throw new IllegalArgumentException("Only student can join a session");
        }

        MentorshipSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found"));

        if (session.getStatus() == SessionStatus.ENDED) {
            throw new IllegalArgumentException("Session already ended");
        }

        session.setStudentId(student.getId());
        session.setStatus(SessionStatus.ACTIVE);
        MentorshipSession saved = sessionRepository.save(session);
        return toResponse(saved);
    }

    public SessionResponse endSession(UUID sessionId, String requesterEmail) {
        User requester = userRepository.findByEmail(requesterEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        MentorshipSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found"));

        boolean isMentor = requester.getId().equals(session.getMentorId());
        boolean isStudent = session.getStudentId() != null && requester.getId().equals(session.getStudentId());
        if (!isMentor && !isStudent) {
            throw new IllegalArgumentException("You are not part of this session");
        }

        session.setStatus(SessionStatus.ENDED);
        MentorshipSession saved = sessionRepository.save(session);
        return toResponse(saved);
    }

    public SessionResponse getSession(UUID sessionId) {
        MentorshipSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found"));
        return toResponse(session);
    }

    private SessionResponse toResponse(MentorshipSession s) {
        return new SessionResponse(s.getId(), s.getMentorId(), s.getStudentId(), s.getStatus(), s.getCreatedAt());
    }
}

