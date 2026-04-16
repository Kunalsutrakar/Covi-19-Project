package com.auth.auth_service.controller;

import com.auth.auth_service.entity.CountryWiseLatest;
import com.auth.auth_service.service.CountryWiseLatestService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/country-wise-latest")
public class CountryWiseLatestController {

    private final CountryWiseLatestService service;

    public CountryWiseLatestController(CountryWiseLatestService service) {
        this.service = service;
    }

    @GetMapping
    public List<CountryWiseLatest> getAll() {
        return service.getAll();
    }

    @GetMapping("/{countryRegion}")
    public CountryWiseLatest getById(@PathVariable String countryRegion) {
        return service.getById(countryRegion);
    }

    @PostMapping
    public CountryWiseLatest create(@RequestBody CountryWiseLatest data) {
        return service.create(data);
    }

    @PutMapping("/{countryRegion}")
    public CountryWiseLatest update(@PathVariable String countryRegion,
                                    @RequestBody CountryWiseLatest data) {
        return service.update(countryRegion, data);
    }

    @DeleteMapping("/{countryRegion}")
    public String delete(@PathVariable String countryRegion) {
        service.delete(countryRegion);
        return "Deleted successfully";
    }
}