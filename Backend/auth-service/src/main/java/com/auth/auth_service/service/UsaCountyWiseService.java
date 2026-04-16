package com.auth.auth_service.service;

import com.auth.auth_service.entity.UsaCountyWise;
import com.auth.auth_service.repository.UsaCountyWiseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsaCountyWiseService {

    private final UsaCountyWiseRepository repository;

    public UsaCountyWiseService(UsaCountyWiseRepository repository) {
        this.repository = repository;
    }

    public List<UsaCountyWise> getAll() {
        return repository.findAll();
    }

    public UsaCountyWise getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("USA county-wise data not found"));
    }

    public UsaCountyWise create(UsaCountyWise data) {
        return repository.save(data);
    }

    public UsaCountyWise update(Long id, UsaCountyWise updated) {
        UsaCountyWise existing = getById(id);

        existing.setIso2(updated.getIso2());
        existing.setIso3(updated.getIso3());
        existing.setCode3(updated.getCode3());
        existing.setFips(updated.getFips());
        existing.setAdmin2(updated.getAdmin2());
        existing.setProvinceState(updated.getProvinceState());
        existing.setCountryRegion(updated.getCountryRegion());
        existing.setLat(updated.getLat());
        existing.setLon(updated.getLon());
        existing.setCombinedKey(updated.getCombinedKey());
        existing.setConfirmed(updated.getConfirmed());
        existing.setDeaths(updated.getDeaths());

        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}