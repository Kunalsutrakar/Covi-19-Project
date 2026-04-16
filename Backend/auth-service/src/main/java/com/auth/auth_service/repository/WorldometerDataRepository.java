package com.auth.auth_service.repository;

import com.auth.auth_service.entity.WorldometerData;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WorldometerDataRepository extends JpaRepository<WorldometerData, String> {
}