package com.homeboard.data.response;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.homeboard.data.Model.OpenMeteoCurrent;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class OpenMeteoResponse {

    private String timezone;
    private OpenMeteoCurrent current;

}
