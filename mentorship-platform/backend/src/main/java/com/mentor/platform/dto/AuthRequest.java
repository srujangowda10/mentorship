package com.mentor.platform.dto;

import com.mentor.platform.domain.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AuthRequest {
    @Email
    private String email;

    @NotBlank
    private String password;

    private Role role;
}

