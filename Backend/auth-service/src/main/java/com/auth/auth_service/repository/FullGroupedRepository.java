package com.auth.auth_service.repository;

import com.auth.auth_service.entity.FullGrouped;
import com.auth.auth_service.entity.FullGroupedId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FullGroupedRepository extends JpaRepository<FullGrouped, FullGroupedId> {
}