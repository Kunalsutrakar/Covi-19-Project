package com.auth.auth_service.service;

import com.auth.auth_service.entity.CountryWiseLatest;
import com.auth.auth_service.repository.CountryWiseLatestRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CountryWiseLatestService {

    private final CountryWiseLatestRepository repository;

    public CountryWiseLatestService(CountryWiseLatestRepository repository) {
        this.repository = repository;
    }

    public List<CountryWiseLatest> getAll() {
        return repository.findAll();
    }

    public CountryWiseLatest getById(String countryRegion) {
        return repository.findById(countryRegion)
                .orElseThrow(() -> new RuntimeException("Country data not found"));
    }

    public CountryWiseLatest create(CountryWiseLatest data) {
        return repository.save(data);
    }

    public CountryWiseLatest update(String countryRegion, CountryWiseLatest updated) {
        CountryWiseLatest existing = repository.findById(countryRegion)
                .orElseThrow(() -> new RuntimeException("Country data not found"));

        existing.setConfirmed(updated.getConfirmed());
        existing.setDeaths(updated.getDeaths());
        existing.setRecovered(updated.getRecovered());
        existing.setActive(updated.getActive());
        existing.setNewCases(updated.getNewCases());
        existing.setNewDeaths(updated.getNewDeaths());
        existing.setNewRecovered(updated.getNewRecovered());
        existing.setDeathsPer100Cases(updated.getDeathsPer100Cases());
        existing.setRecoveredPer100Cases(updated.getRecoveredPer100Cases());
        existing.setDeathsPer100Recovered(updated.getDeathsPer100Recovered());
        existing.setConfirmedLastWeek(updated.getConfirmedLastWeek());
        existing.setOneWeekChange(updated.getOneWeekChange());
        existing.setOneWeekPercentIncrease(updated.getOneWeekPercentIncrease());
        existing.setWhoRegion(updated.getWhoRegion());

        return repository.save(existing);
    }

    public void delete(String countryRegion) {
        repository.deleteById(countryRegion);
    }
}