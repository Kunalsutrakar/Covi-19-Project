package com.auth.auth_service.entity;

import java.io.Serializable;
import java.util.Objects;

public class FullGroupedId implements Serializable {

    private String date;
    private String countryRegion;

    public FullGroupedId() {
    }

    public FullGroupedId(String date, String countryRegion) {
        this.date = date;
        this.countryRegion = countryRegion;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getCountryRegion() {
        return countryRegion;
    }

    public void setCountryRegion(String countryRegion) {
        this.countryRegion = countryRegion;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof FullGroupedId)) return false;
        FullGroupedId that = (FullGroupedId) o;
        return Objects.equals(date, that.date) &&
                Objects.equals(countryRegion, that.countryRegion);
    }

    @Override
    public int hashCode() {
        return Objects.hash(date, countryRegion);
    }
}