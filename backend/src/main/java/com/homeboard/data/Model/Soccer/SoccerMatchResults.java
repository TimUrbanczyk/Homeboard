package com.homeboard.data.Model.Soccer;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class SoccerMatchResults {
    private String resultName;
    private int pointsTeam1;
    private int pointsTeam2;
    private int resultTypeID; // 1 = Halbzeit, 2 = Endergebnis
}
