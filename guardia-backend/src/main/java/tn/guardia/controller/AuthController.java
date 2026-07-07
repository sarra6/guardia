package tn.guardia.controller;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.guardia.dto.AuthRequest;
import tn.guardia.dto.AuthResponse;
import tn.guardia.service.MockDataService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final MockDataService mockDataService;

    public AuthController(MockDataService mockDataService) {
        this.mockDataService = mockDataService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest request) {
        return mockDataService.authenticate(request.email(), request.password())
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(401).build());
    }
}
