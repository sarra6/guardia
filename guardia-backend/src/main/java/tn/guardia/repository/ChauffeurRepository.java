package tn.guardia.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.guardia.model.Chauffeur;

import java.util.Optional;

public interface ChauffeurRepository extends JpaRepository<Chauffeur, Long> {
    Optional<Chauffeur> findById(Long id);
}
