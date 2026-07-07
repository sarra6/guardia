package tn.guardia.model;

import java.util.List;

public record PredictionResponse(
        int prevusMoisProchain,
        long hautRisque,
        String economiesPotentielles,
        List<MonthlyEvolution> evolution,
        List<Sinistre> anomalies,
        List<RiskFactor> facteursDeRisque
) {
    public record MonthlyEvolution(String mois, Integer sinistres, Integer cout, Integer prevus) {
    }

    public record RiskFactor(String factor, int score) {
    }
}
