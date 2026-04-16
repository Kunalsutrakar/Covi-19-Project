package com.auth.auth_service.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "worldometer_data")
@Getter
@Setter
public class WorldometerData {

    @Id
    @Column(name = "country/region")
    private String countryRegion;

    @Column(name = "continent")
    private String continent;

    @Column(name = "population")
    private Long population;

    @Column(name = "total_cases")
    private Long totalCases;

    @Column(name = "new_cases")
    private String newCases;

    @Column(name = "total_deaths")
    private Long totalDeaths;

    @Column(name = "new_deaths")
    private String newDeaths;

    @Column(name = "total_recovered")
    private Long totalRecovered;

    @Column(name = "new_recovered")
    private String newRecovered;

    @Column(name = "active_cases")
    private Long activeCases;

    @Column(name = "serious,critical")
    private Long seriousCritical;

    @Column(name = "tot cases/1m pop")
    private Double totalCasesPer1MPop;

    @Column(name = "deaths/1m pop")
    private Double deathsPer1MPop;

    @Column(name = "total_tests")
    private Long totalTests;

    @Column(name = "tests/1m pop")
    private Double testsPer1MPop;

    @Column(name = "who region")
    private String whoRegion;
}