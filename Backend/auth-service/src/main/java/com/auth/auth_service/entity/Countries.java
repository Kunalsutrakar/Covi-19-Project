package com.auth.auth_service.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "countries")
@Getter
@Setter
public class Countries {

    @Id
    @Column(name = "Country")
    private String country;

    @Column(name = "Confirmed")
    private Long confirmed;

    @Column(name = "Deaths")
    private Long deaths;

    @Column(name = "Recovered")
    private Long recovered;

    @Column(name = "Active")
    private Long active;

    @Column(name = "Latitude")
    private Double latitude;

    @Column(name = "Longitude")
    private Double longitude;
}