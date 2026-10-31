package com.homeboard.data.Model.PublicTransport;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class Transportation {
    private Destination destination;
}
