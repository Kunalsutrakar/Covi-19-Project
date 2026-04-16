package com.auth.auth_service.repository;

import com.auth.auth_service.entity.DayWise;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DayWiseRepository extends JpaRepository<DayWise, String> {
}