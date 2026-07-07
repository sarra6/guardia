package tn.guardia.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.guardia.model.Sinistre;
import tn.guardia.service.MockDataService;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/sinistres")
public class SinistreController {

    private final MockDataService mockDataService;

    public SinistreController(MockDataService mockDataService) {
        this.mockDataService = mockDataService;
    }

    @GetMapping
    public List<Sinistre> getAll() {
        return mockDataService.getAllSinistres();
    }

    @GetMapping("/{id}")
    public Optional<Sinistre> getOne(@PathVariable Long id) {
        return mockDataService.getSinistreById(id);
    }

    @PostMapping
    public Sinistre create(@RequestBody Sinistre sinistre) {
        return mockDataService.createSinistre(sinistre);
    }
}
