package com.mentor.platform.repository;

import com.mentor.platform.domain.MentorshipSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface SessionRepository extends JpaRepository<MentorshipSession, UUID> {
}

