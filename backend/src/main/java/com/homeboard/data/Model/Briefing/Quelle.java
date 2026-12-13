package com.homeboard.data.Model.Briefing;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class Quelle {
    private String name;
    private String url;
}
