package com.homeboard.data.Model.Soccer;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class SoccerTeam {
    private int teamId;
    private String teamName;
    private String shortName;
    private String teamIconUrl;
}
