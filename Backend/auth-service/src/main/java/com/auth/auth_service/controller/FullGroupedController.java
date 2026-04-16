package com.auth.auth_service.controller;

import com.auth.auth_service.entity.FullGrouped;
import com.auth.auth_service.service.FullGroupedService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/full-grouped")
public class FullGroupedController {

    private final FullGroupedService service;

    public FullGroupedController(FullGroupedService service) {
        this.service = service;
    }

    @GetMapping
    public List<FullGrouped> getAll() {
        return service.getAll();
    }

    @GetMapping("/{date}/{countryRegion}")
    public FullGrouped getById(
            @PathVariable String date,
            @PathVariable String countryRegion
    ) {
        return service.getById(date, countryRegion);
    }

    @PostMapping
    public FullGrouped create(@RequestBody FullGrouped data) {
        return service.create(data);
    }

    @PutMapping("/{date}/{countryRegion}")
    public FullGrouped update(
            @PathVariable String date,
            @PathVariable String countryRegion,
            @RequestBody FullGrouped data
    ) {
        return service.update(date, countryRegion, data);
    }

    @DeleteMapping("/{date}/{countryRegion}")
    public String delete(
            @PathVariable String date,
            @PathVariable String countryRegion
    ) {
        service.delete(date, countryRegion);
        return "Deleted successfully";
    }
}