package com.auth.auth_service.controller;

import com.auth.auth_service.entity.Covid19CleanComplete;
import com.auth.auth_service.service.Covid19CleanCompleteService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/covid-clean-complete")
public class Covid19CleanCompleteController {

    private final Covid19CleanCompleteService service;

    public Covid19CleanCompleteController(Covid19CleanCompleteService service) {
        this.service = service;
    }

    @GetMapping
    public List<Covid19CleanComplete> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Covid19CleanComplete getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public Covid19CleanComplete create(@RequestBody Covid19CleanComplete data) {
        return service.create(data);
    }

    @PutMapping("/{id}")
    public Covid19CleanComplete update(@PathVariable Long id, @RequestBody Covid19CleanComplete data) {
        return service.update(id, data);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        service.delete(id);
        return "Deleted successfully";
    }
}