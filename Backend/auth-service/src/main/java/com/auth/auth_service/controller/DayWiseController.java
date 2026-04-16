package com.auth.auth_service.controller;

import com.auth.auth_service.entity.DayWise;
import com.auth.auth_service.service.DayWiseService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/day-wise")
public class DayWiseController {

    private final DayWiseService service;

    public DayWiseController(DayWiseService service) {
        this.service = service;
    }

    @GetMapping
    public List<DayWise> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public DayWise getById(@PathVariable String id) {
        return service.getById(id);
    }

    @PostMapping
    public DayWise create(@RequestBody DayWise data) {
        return service.create(data);
    }

    @PutMapping("/{id}")
    public DayWise update(@PathVariable String id, @RequestBody DayWise data) {
        return service.update(id, data);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable String id) {
        service.delete(id);
        return "Deleted successfully";
    }
}