package com.homeboard.data.Model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class OpenMeteoCurrent {

    private String time;

    @JsonProperty("temperature_2m")
    private double temperature;

    @JsonProperty("is_day")
    private int isDay;

    private double rain;
    private double snowfall;

    @JsonProperty("cloud_cover")
    private int cloudCover;
}
