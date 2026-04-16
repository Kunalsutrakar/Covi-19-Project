package com.auth.auth_service.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "usa_county_wise")
@Getter
@Setter
public class UsaCountyWise {

    @Id
    @Column(name = "UID")
    private Long uid;

    @Column(name = "iso2")
    private String iso2;

    @Column(name = "iso3")
    private String iso3;

    @Column(name = "code3")
    private Long code3;

    @Column(name = "FIPS")
    private Long fips;

    @Column(name = "Admin2")
    private String admin2;

    @Column(name = "Province_State")
    private String provinceState;

    @Column(name = "Country_Region")
    private String countryRegion;

    @Column(name = "Lat")
    private Double lat;

    @Column(name = "Long_")
    private Double lon;

    @Column(name = "Combined_Key")
    private String combinedKey;

    @Column(name = "Confirmed")
    private Long confirmed;

    @Column(name = "Deaths")
    private Long deaths;
}