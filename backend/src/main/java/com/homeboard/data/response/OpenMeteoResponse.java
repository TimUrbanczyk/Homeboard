package com.homeboard.data.response;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class OpenMeteoResponse {

    private String timezone;
    private Current current;

    @Data
    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Current {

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
}
