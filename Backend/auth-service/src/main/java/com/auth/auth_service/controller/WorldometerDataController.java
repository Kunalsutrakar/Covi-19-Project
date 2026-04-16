package com.auth.auth_service.controller;

import com.auth.auth_service.entity.WorldometerData;
import com.auth.auth_service.service.WorldometerDataService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/worldometer-data")
public class WorldometerDataController {

    private final WorldometerDataService service;

    public WorldometerDataController(WorldometerDataService service) {
        this.service = service;
    }

    @GetMapping
    public List<WorldometerData> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public WorldometerData getById(@PathVariable String id) {
        return service.getById(id);
    }

    @PostMapping
    public WorldometerData create(@RequestBody WorldometerData data) {
        return service.create(data);
    }

    @PutMapping("/{id}")
    public WorldometerData update(@PathVariable String id, @RequestBody WorldometerData data) {
        return service.update(id, data);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable String id) {
        service.delete(id);
        return "Deleted successfully";
    }
}