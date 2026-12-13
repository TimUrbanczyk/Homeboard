package com.homeboard.data.Model.Briefing;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class Meldung {
    private int id;
    private String titel;
    private String zusammenfassung;
    private String kategorie;
    private int wichtigkeit;
    private List<Quelle> quellen = new ArrayList<>();
}
