package com.auth.auth_service.service;

import com.auth.auth_service.entity.WorldometerData;
import com.auth.auth_service.repository.WorldometerDataRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WorldometerDataService {

    private final WorldometerDataRepository repository;

    public WorldometerDataService(WorldometerDataRepository repository) {
        this.repository = repository;
    }

    public List<WorldometerData> getAll() {
        return repository.findAll();
    }

    public WorldometerData getById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Worldometer data not found"));
    }

    public WorldometerData create(WorldometerData data) {
        return repository.save(data);
    }

    public WorldometerData update(String id, WorldometerData updated) {
        WorldometerData existing = getById(id);

        existing.setContinent(updated.getContinent());
        existing.setPopulation(updated.getPopulation());
        existing.setTotalCases(updated.getTotalCases());
        existing.setNewCases(updated.getNewCases());
        existing.setTotalDeaths(updated.getTotalDeaths());
        existing.setNewDeaths(updated.getNewDeaths());
        existing.setTotalRecovered(updated.getTotalRecovered());
        existing.setNewRecovered(updated.getNewRecovered());
        existing.setActiveCases(updated.getActiveCases());
        existing.setSeriousCritical(updated.getSeriousCritical());
        existing.setTotalCasesPer1MPop(updated.getTotalCasesPer1MPop());
        existing.setDeathsPer1MPop(updated.getDeathsPer1MPop());
        existing.setTotalTests(updated.getTotalTests());
        existing.setTestsPer1MPop(updated.getTestsPer1MPop());
        existing.setWhoRegion(updated.getWhoRegion());

        return repository.save(existing);
    }

    public void delete(String id) {
        repository.deleteById(id);
    }
}