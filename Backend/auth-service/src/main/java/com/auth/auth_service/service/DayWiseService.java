package com.auth.auth_service.service;

import com.auth.auth_service.entity.DayWise;
import com.auth.auth_service.repository.DayWiseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DayWiseService {

    private final DayWiseRepository repository;

    public DayWiseService(DayWiseRepository repository) {
        this.repository = repository;
    }

    public List<DayWise> getAll() {
        return repository.findAll();
    }

    public DayWise getById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Day-wise data not found"));
    }

    public DayWise create(DayWise data) {
        return repository.save(data);
    }

    public DayWise update(String id, DayWise updated) {
        DayWise existing = getById(id);

        existing.setConfirmed(updated.getConfirmed());
        existing.setDeaths(updated.getDeaths());
        existing.setRecovered(updated.getRecovered());
        existing.setActive(updated.getActive());

        return repository.save(existing);
    }

    public void delete(String id) {
        repository.deleteById(id);
    }
}