package com.auth.auth_service.service;


import com.auth.auth_service.entity.Country;
import com.auth.auth_service.repository.CountryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CountryService {

    private final CountryRepository repository;

    public CountryService(CountryRepository repository) {
        this.repository = repository;
    }

    public List<Country> getAll() {
        return repository.findAll();
    }

    public Country getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Country not found"));
    }

    public Country create(Country country) {
        return repository.save(country);
    }

    public Country update(Long id, Country updated) {
        Country existing = getById(id);
        existing.setCountryName(updated.getCountryName());
        existing.setContinent(updated.getContinent());
        existing.setWhoRegion(updated.getWhoRegion());
        existing.setConfirmed(updated.getConfirmed());
        existing.setDeaths(updated.getDeaths());
        existing.setRecovered(updated.getRecovered());
        existing.setActive(updated.getActive());
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}