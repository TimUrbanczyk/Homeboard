package com.homeboard.data.Model.Briefing;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class Fehler {
    private String quelle;
    private String grund;
}
