package com.homeboard.data.response;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.homeboard.data.Model.PublicTransport.StopEvent;
import lombok.Data;
import java.util.List;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class VRRResponse {
    private List<StopEvent> stopEvents;
}
