package com.auth.auth_service.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "covid_19_clean_complete")
@Getter
@Setter
public class Covid19CleanComplete {

    @Id
    @Column(name = "id")
    private Long id;

    @Column(name = "Province/State")
    private String provinceState;

    @Column(name = "Country/Region")
    private String countryRegion;

    @Column(name = "Lat")
    private Double lat;

    @Column(name = "Long")
    private Double lon;

    @Column(name = "Date")
    private String date;

    @Column(name = "Confirmed")
    private Long confirmed;

    @Column(name = "Deaths")
    private Long deaths;

    @Column(name = "Recovered")
    private Long recovered;

    @Column(name = "Active")
    private Long active;

    @Column(name = "WHO Region")
    private String whoRegion;
}