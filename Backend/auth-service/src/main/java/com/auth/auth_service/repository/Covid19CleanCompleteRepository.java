package com.auth.auth_service.repository;

import com.auth.auth_service.entity.Covid19CleanComplete;
import org.springframework.data.jpa.repository.JpaRepository;

public interface Covid19CleanCompleteRepository extends JpaRepository<Covid19CleanComplete, Long> {
}