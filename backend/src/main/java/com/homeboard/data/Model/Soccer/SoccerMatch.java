package com.homeboard.data.Model.Soccer;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.List;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class SoccerMatch {
    private int matchID;
    private Instant matchDateTimeUTC;
    private LocalDateTime lastUpdateDateTime;
    private String leagueName;
    private SoccerTeam team1;
    private SoccerTeam team2;
    private boolean matchIsFinished;
    private List<SoccerMatchResults> matchResults;
    private List<SoccerGoal> goals; // wird während des Spiels live befüllt
}
