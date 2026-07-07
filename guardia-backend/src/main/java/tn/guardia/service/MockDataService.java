package tn.guardia.service;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;
import tn.guardia.dto.AuthResponse;
import tn.guardia.model.Chauffeur;
import tn.guardia.model.Sinistre;
import tn.guardia.model.Utilisateur;
import tn.guardia.repository.ChauffeurRepository;
import tn.guardia.repository.SinistreRepository;
import tn.guardia.repository.UtilisateurRepository;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.*;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.Collectors;

@Service
public class MockDataService implements CommandLineRunner {

    private final UtilisateurRepository utilisateurRepository;
    private final ChauffeurRepository chauffeurRepository;
    private final SinistreRepository sinistreRepository;

    public MockDataService(UtilisateurRepository utilisateurRepository,
                          ChauffeurRepository chauffeurRepository,
                          SinistreRepository sinistreRepository) {
        this.utilisateurRepository = utilisateurRepository;
        this.chauffeurRepository = chauffeurRepository;
        this.sinistreRepository = sinistreRepository;
    }

    @Override
    public void run(String... args) {
        seedUtilisateurs();
        seedChauffeurs();
        seedSinistres();
    }

    private void seedUtilisateurs() {
        if (utilisateurRepository.count() == 0) {
            utilisateurRepository.save(new Utilisateur(null, "admin@guardia.tn", "admin123", "ADMIN", "Système", "Admin"));
            utilisateurRepository.save(new Utilisateur(null, "gestionnaire@guardia.tn", "123456", "GESTIONNAIRE", "Karim", "Belhadj"));
            utilisateurRepository.save(new Utilisateur(null, "chauffeur@guardia.tn", "123456", "CHAUFFEUR", "Ali", "Mansouri"));
        }
    }

    private void seedChauffeurs() {
        if (chauffeurRepository.count() == 0) {
            chauffeurRepository.save(new Chauffeur(null, "Ali", "Mansouri", "Toyota Corolla TU-1234", "+216 22 345 678", LocalDate.of(2021, 1, 15), 5, 74, true, 36.8065, 10.1815));
            chauffeurRepository.save(new Chauffeur(null, "Sami", "Chaari", "VW Golf RS-5678", "+216 55 678 901", LocalDate.of(2019, 6, 10), 2, 32, true, 34.7400, 10.7600));
            chauffeurRepository.save(new Chauffeur(null, "Khaled", "Ben Salah", "Peugeot 301 SF-9012", "+216 98 234 567", LocalDate.of(2022, 3, 20), 1, 18, true, 35.8245, 10.6346));
            chauffeurRepository.save(new Chauffeur(null, "Ahmed", "Trabelsi", "Renault Clio SU-3456", "+216 20 111 222", LocalDate.of(2020, 9, 1), 8, 91, false, 36.3682, 9.5375));
            chauffeurRepository.save(new Chauffeur(null, "Fatma", "Ayari", "Hyundai i10 NB-7890", "+216 50 999 888", LocalDate.of(2023, 1, 5), 0, 9, true, 36.4513, 10.7357));
            chauffeurRepository.save(new Chauffeur(null, "Youssef", "Hammami", "Kia Picanto KB-3344", "+216 77 123 456", LocalDate.of(2021, 7, 20), 3, 55, true, 36.1913, 9.5590));
        }
    }

    private void seedSinistres() {
        if (sinistreRepository.count() == 0) {
            sinistreRepository.save(new Sinistre(null, "GRD-001", 1L, "Ali Mansouri", LocalDate.of(2025, 6, 12), "Collision", "Grave", "Route GP1", "Tunis", "EN_COURS", new BigDecimal(4200), 82, false, 36.8065, 10.1815));
            sinistreRepository.save(new Sinistre(null, "GRD-002", 2L, "Sami Chaari", LocalDate.of(2025, 6, 10), "Vol partiel", "Modérée", "Parking Bourguiba", "Sfax", "RESOLU", new BigDecimal(1500), 41, false, 34.7400, 10.7600));
            sinistreRepository.save(new Sinistre(null, "GRD-003", 4L, "Ahmed Trabelsi", LocalDate.of(2025, 6, 8), "Collision", "Critique", "Autoroute A1", "Sousse", "EN_COURS", new BigDecimal(12000), 94, true, 35.8245, 10.6346));
            sinistreRepository.save(new Sinistre(null, "GRD-004", 1L, "Ali Mansouri", LocalDate.of(2025, 5, 30), "Bris glace", "Faible", "Zone Industrielle", "Bizerte", "RESOLU", new BigDecimal(350), 21, false, 37.2746, 9.8741));
            sinistreRepository.save(new Sinistre(null, "GRD-005", 3L, "Khaled Ben Salah", LocalDate.of(2025, 5, 25), "Dommage tiers", "Modérée", "Rue de Marseille", "Tunis", "NOUVEAU", new BigDecimal(2800), 37, false, 36.8200, 10.1900));
            sinistreRepository.save(new Sinistre(null, "GRD-006", 6L, "Youssef Hammami", LocalDate.of(2025, 5, 20), "Collision", "Grave", "Route nationale 4", "Kairouan", "EN_COURS", new BigDecimal(6500), 63, false, 35.6784, 10.0963));
            sinistreRepository.save(new Sinistre(null, "GRD-007", 4L, "Ahmed Trabelsi", LocalDate.of(2025, 5, 15), "Vol partiel", "Modérée", "Centre commercial", "Sfax", "REJETE", new BigDecimal(800), 88, true, 34.7500, 10.7700));
        }
    }

    public List<Chauffeur> getAllChauffeurs() {
        return chauffeurRepository.findAll();
    }

    public Optional<Chauffeur> getChauffeurById(Long id) {
        return chauffeurRepository.findById(id);
    }

    public List<Sinistre> getAllSinistres() {
        return sinistreRepository.findAll();
    }

    public Optional<Sinistre> getSinistreById(Long id) {
        return sinistreRepository.findById(id);
    }

    public synchronized Sinistre createSinistre(Sinistre sinistre) {
        List<Sinistre> all = sinistreRepository.findAll();
        long nextId = all.isEmpty() ? 1 : all.get(all.size() - 1).getId() + 1;
        String nextRef = String.format("GRD-%03d", nextId);
        sinistre.setId(nextId);
        sinistre.setRef(nextRef);
        sinistre.setStatut("NOUVEAU");
        sinistre.setScore(ThreadLocalRandom.current().nextInt(20, 100));
        sinistre.setSuspect(false);
        if (sinistre.getCout() == null) {
            sinistre.setCout(BigDecimal.ZERO);
        }
        if (sinistre.getLat() == 0 && sinistre.getLng() == 0) {
            sinistre.setLat(36.8);
            sinistre.setLng(10.2);
        }
        return sinistreRepository.save(sinistre);
    }

    public Optional<AuthResponse> authenticate(String email, String password) {
        return utilisateurRepository.findByEmail(email)
                .filter(u -> u.getPassword().equals(password))
                .map(u -> new AuthResponse(
                        u.getId(),
                        u.getEmail(),
                        u.getPrenom() != null ? u.getPrenom() : "",
                        u.getNom() != null ? u.getNom() : "",
                        u.getRole(),
                        "mock-jwt-" + System.currentTimeMillis()
                ));
    }

    public PredictionResponse getPredictions() {
        List<Chauffeur> chauffeurs = chauffeurRepository.findAll();
        List<Sinistre> sinistres = sinistreRepository.findAll();

        List<PredictionResponse.MonthlyEvolution> evolution = new ArrayList<>();
        String[] mois = new String[]{"Jan", "Fév", "Mar", "Avr", "Mai", "Jun"};
        int[] sinistresValues = new int[]{12, 19, 15, 22, 18, 25};
        Integer[] coutValues = new Integer[]{18400, 27600, 21000, 34500, 26800, 38200};
        Integer[] prevusValues = new Integer[]{null, null, null, null, null, null};

        for (int i = 0; i < mois.length; i++) {
            evolution.add(new PredictionResponse.MonthlyEvolution(mois[i], sinistresValues[i], coutValues[i], prevusValues[i]));
        }
        evolution.add(new PredictionResponse.MonthlyEvolution("Jul", null, null, 23));
        evolution.add(new PredictionResponse.MonthlyEvolution("Aoû", null, null, 27));
        evolution.add(new PredictionResponse.MonthlyEvolution("Sep", null, null, 20));

        List<Sinistre> anomalies = sinistres.stream().filter(Sinistre::isSuspect).map(s -> {
            Sinistre copy = new Sinistre();
            copy.setId(s.getId());
            copy.setRef(s.getRef());
            copy.setChauffeur(s.getChauffeur());
            copy.setType(s.getType());
            copy.setDate(s.getDate());
            copy.setStatut(s.getStatut());
            return copy;
        }).collect(Collectors.toList());

        List<PredictionResponse.RiskFactor> facteursDeRisque = List.of(
                new PredictionResponse.RiskFactor("Sinistres répétés", 72),
                new PredictionResponse.RiskFactor("Zone géographique", 67),
                new PredictionResponse.RiskFactor("Heure nocturne", 54),
                new PredictionResponse.RiskFactor("Conditions météo", 41),
                new PredictionResponse.RiskFactor("Ancienneté < 1 an", 38)
        );

        BigDecimal coutMoyen = BigDecimal.valueOf(38000);
        String economies = "32 000 DT";

        long hautRisque = chauffeurs.stream().filter(c -> c.getScore() >= 70).count();

        return new PredictionResponse(23, hautRisque, economies, evolution, anomalies, facteursDeRisque);
    }
}
