package com.auth.auth_service.service;

import com.auth.auth_service.entity.Covid19CleanComplete;
import com.auth.auth_service.repository.Covid19CleanCompleteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class Covid19CleanCompleteService {

    private final Covid19CleanCompleteRepository repository;

    public Covid19CleanCompleteService(Covid19CleanCompleteRepository repository) {
        this.repository = repository;
    }

    public List<Covid19CleanComplete> getAll() {
        return repository.findAll();
    }

    public Covid19CleanComplete getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Covid clean complete data not found"));
    }

    public Covid19CleanComplete create(Covid19CleanComplete data) {
        return repository.save(data);
    }

    public Covid19CleanComplete update(Long id, Covid19CleanComplete updated) {
        Covid19CleanComplete existing = getById(id);

        existing.setProvinceState(updated.getProvinceState());
        existing.setCountryRegion(updated.getCountryRegion());
        existing.setLat(updated.getLat());
        existing.setLon(updated.getLon());
        existing.setDate(updated.getDate());
        existing.setConfirmed(updated.getConfirmed());
        existing.setDeaths(updated.getDeaths());
        existing.setRecovered(updated.getRecovered());
        existing.setActive(updated.getActive());
        existing.setWhoRegion(updated.getWhoRegion());

        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}