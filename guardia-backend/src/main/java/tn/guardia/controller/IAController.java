package tn.guardia.controller;

import org.springframework.web.bind.annotation.*;
import tn.guardia.model.PredictionResponse;
import tn.guardia.service.MockDataService;

@RestController
@RequestMapping("/api/ia")
public class IAController {

    private final MockDataService mockDataService;

    public IAController(MockDataService mockDataService) {
        this.mockDataService = mockDataService;
    }

    @GetMapping("/predictions")
    public PredictionResponse predictions() {
        return mockDataService.getPredictions();
    }
}
