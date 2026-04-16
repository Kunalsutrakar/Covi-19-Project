package com.auth.auth_service.repository;

import com.auth.auth_service.entity.CountryWiseLatest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CountryWiseLatestRepository extends JpaRepository<CountryWiseLatest, String> {
}