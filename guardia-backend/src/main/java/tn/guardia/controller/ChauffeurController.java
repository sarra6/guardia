package tn.guardia.controller;

import org.springframework.web.bind.annotation.*;
import tn.guardia.model.Chauffeur;
import tn.guardia.service.MockDataService;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/chauffeurs")
public class ChauffeurController {

    private final MockDataService mockDataService;

    public ChauffeurController(MockDataService mockDataService) {
        this.mockDataService = mockDataService;
    }

    @GetMapping
    public List<Chauffeur> getAll() {
        return mockDataService.getAllChauffeurs();
    }

    @GetMapping("/{id}")
    public Optional<Chauffeur> getOne(@PathVariable Long id) {
        return mockDataService.getChauffeurById(id);
    }
}
