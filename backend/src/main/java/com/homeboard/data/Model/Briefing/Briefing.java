package com.homeboard.data.Model.Briefing;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class Briefing {

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate datum;

    @JsonProperty("erstellt_um")
    @JsonFormat(pattern = "HH:mm")
    private LocalTime erstelltUm;

    @JsonProperty("anzahl_meldungen")
    private int anzahlMeldungen;

    private List<Meldung> meldungen = new ArrayList<>();

    private List<Fehler> fehler = new ArrayList<>();
}
