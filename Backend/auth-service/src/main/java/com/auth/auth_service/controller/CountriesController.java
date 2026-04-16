package com.auth.auth_service.controller;

import com.auth.auth_service.entity.Countries;
import com.auth.auth_service.service.CountriesService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/countries")
public class CountriesController {

    private final CountriesService service;

    public CountriesController(CountriesService service) {
        this.service = service;
    }

    @GetMapping
    public List<Countries> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Countries getById(@PathVariable String id) {
        return service.getById(id);
    }

    @PostMapping
    public Countries create(@RequestBody Countries data) {
        return service.create(data);
    }

    @PutMapping("/{id}")
    public Countries update(@PathVariable String id, @RequestBody Countries data) {
        return service.update(id, data);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable String id) {
        service.delete(id);
        return "Deleted successfully";
    }
}