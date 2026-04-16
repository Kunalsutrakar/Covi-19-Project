package com.auth.auth_service.service;

import com.auth.auth_service.entity.Countries;
import com.auth.auth_service.repository.CountriesRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CountriesService {

    private final CountriesRepository repository;

    public CountriesService(CountriesRepository repository) {
        this.repository = repository;
    }

    public List<Countries> getAll() {
        return repository.findAll();
    }

    public Countries getById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Country data not found"));
    }

    public Countries create(Countries data) {
        return repository.save(data);
    }

    public Countries update(String id, Countries updated) {
        Countries existing = getById(id);

        existing.setConfirmed(updated.getConfirmed());
        existing.setDeaths(updated.getDeaths());
        existing.setRecovered(updated.getRecovered());
        existing.setActive(updated.getActive());
        existing.setLatitude(updated.getLatitude());
        existing.setLongitude(updated.getLongitude());

        return repository.save(existing);
    }

    public void delete(String id) {
        repository.deleteById(id);
    }
}