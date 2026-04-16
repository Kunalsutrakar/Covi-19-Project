package com.auth.auth_service.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "country_wise_latest")
@Getter
@Setter
public class CountryWiseLatest {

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

    @Column(name = "Deaths / 100 Cases")
    private Double deathsPer100Cases;

    @Column(name = "Recovered / 100 Cases")
    private Double recoveredPer100Cases;

    @Column(name = "Deaths / 100 Recovered")
    private Double deathsPer100Recovered;

    @Column(name = "Confirmed last week")
    private Long confirmedLastWeek;

    @Column(name = "1 week change")
    private Long oneWeekChange;

    @Column(name = "1 week % increase")
    private Double oneWeekPercentIncrease;

    @Column(name = "WHO Region")
    private String whoRegion;
}