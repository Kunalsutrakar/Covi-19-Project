package com.auth.auth_service.repository;

import com.auth.auth_service.entity.UserEntity;

//package com.auth.auth_service.entity.UserEntity
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserEntity, Long> {
    Optional<UserEntity> findByEmail(String email);
    boolean existsByEmail(String email);
}