package com.homeboard.data.Model.PublicTransport;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class StopEvent {

    private PublicTransportLocation location;
    private String departureTimePlanned;
    private String departureTimeEstimated;
    private Transportation transportation;

}
