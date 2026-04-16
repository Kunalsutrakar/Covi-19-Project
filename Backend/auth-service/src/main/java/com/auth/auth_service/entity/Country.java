package com.auth.auth_service.entity;

import jakarta.persistence.*;
        import lombok.*;

@Entity
@Table(name = "countries")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Country {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "country_name")
    private String countryName;

    private String continent;

    @Column(name = "who_region")
    private String whoRegion;

    private Long confirmed;
    private Long deaths;
    private Long recovered;
    private Long active;
}