package com.auth.auth_service.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "full_grouped")
@Getter
@Setter
@IdClass(FullGroupedId.class)
public class FullGrouped {

    @Id
    @Column(name = "Date")
    private String date;

    @Id
    @Column(name = "Country/Region")
    private String countryRegion;

    @Column(name = "Confirmed")
    private Long confirmed;

    @Column(name = "Deaths")
    private Long deaths;

    @Column(name = "Recovered")
    private Long recovered;

    @Column(name = "Active")
    private Long active;

    @Column(name = "New cases")
    private Long newCases;

    @Column(name = "New deaths")
    private Long newDeaths;

    @Column(name = "New recovered")
    private Long newRecovered;
}