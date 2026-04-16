package com.auth.auth_service.service;

import com.auth.auth_service.entity.FullGrouped;
import com.auth.auth_service.entity.FullGroupedId;
import com.auth.auth_service.repository.FullGroupedRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FullGroupedService {

    private final FullGroupedRepository repository;

    public FullGroupedService(FullGroupedRepository repository) {
        this.repository = repository;
    }

    public List<FullGrouped> getAll() {
        return repository.findAll();
    }

    public FullGrouped getById(String date, String countryRegion) {
        FullGroupedId id = new FullGroupedId(date, countryRegion);
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Full grouped data not found"));
    }

    public FullGrouped create(FullGrouped data) {
        return repository.save(data);
    }

    public FullGrouped update(String date, String countryRegion, FullGrouped updated) {
        FullGrouped existing = getById(date, countryRegion);

        existing.setConfirmed(updated.getConfirmed());
        existing.setDeaths(updated.getDeaths());
        existing.setRecovered(updated.getRecovered());
        existing.setActive(updated.getActive());
        existing.setNewCases(updated.getNewCases());
        existing.setNewDeaths(updated.getNewDeaths());
        existing.setNewRecovered(updated.getNewRecovered());

        return repository.save(existing);
    }

    public void delete(String date, String countryRegion) {
        FullGroupedId id = new FullGroupedId(date, countryRegion);
        repository.deleteById(id);
    }
}