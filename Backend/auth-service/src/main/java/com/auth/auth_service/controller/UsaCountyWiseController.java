package com.auth.auth_service.controller;

import com.auth.auth_service.entity.UsaCountyWise;
import com.auth.auth_service.service.UsaCountyWiseService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/usa-county-wise")
public class UsaCountyWiseController {

    private final UsaCountyWiseService service;

    public UsaCountyWiseController(UsaCountyWiseService service) {
        this.service = service;
    }

    @GetMapping
    public List<UsaCountyWise> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public UsaCountyWise getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public UsaCountyWise create(@RequestBody UsaCountyWise data) {
        return service.create(data);
    }

    @PutMapping("/{id}")
    public UsaCountyWise update(@PathVariable Long id, @RequestBody UsaCountyWise data) {
        return service.update(id, data);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.delete(id);
        return "Deleted successfully";
    }
}