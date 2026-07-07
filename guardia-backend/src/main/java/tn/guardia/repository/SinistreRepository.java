package tn.guardia.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.guardia.model.Sinistre;

import java.util.List;
import java.util.Optional;

public interface SinistreRepository extends JpaRepository<Sinistre, Long> {
    List<Sinistre> findAll();
    Optional<Sinistre> findById(Long id);
}
