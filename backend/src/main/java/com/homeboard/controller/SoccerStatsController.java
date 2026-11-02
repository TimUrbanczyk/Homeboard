package com.homeboard.controller;

import com.homeboard.Service.SoccerStatsService;
import com.homeboard.data.DTO.SoccerOverviewDTO;
import com.homeboard.data.Model.Soccer.SoccerMatch;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SoccerStatsController {

    private final SoccerStatsService soccerStatsService;

    public SoccerStatsController(SoccerStatsService soccerStatsService) {
        this.soccerStatsService = soccerStatsService;
    }

    @GetMapping("/soccermatch/{name}/last")
    public SoccerMatch getLastSoccerMatchByName(@PathVariable String name){
        return soccerStatsService.getLastSoccerMatchByName(name);
    }

    @GetMapping("/soccermatch/{name}/overview")
    public SoccerOverviewDTO getOverviewByName(@PathVariable String name){
        return soccerStatsService.getOverviewByName(name);
    }
}
