package tn.guardia.dto;

public record AuthResponse(Long id, String email, String prenom, String nom, String role, String token) {
}
