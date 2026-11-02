package com.homeboard.data.Model.Soccer;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class SoccerGoal {
    private int scoreTeam1;
    private int scoreTeam2;
    private int matchMinute;
}
