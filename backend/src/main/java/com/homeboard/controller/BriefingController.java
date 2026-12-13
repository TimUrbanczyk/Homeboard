package com.homeboard.controller;

import com.homeboard.Service.BriefingService;
import com.homeboard.data.Model.Briefing.Briefing;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class BriefingController {

    private final BriefingService briefingService;

    public BriefingController(BriefingService briefingService){
        this.briefingService = briefingService;
    }

    @GetMapping("/briefing")
    public Briefing getHourlyBriefing(){
        return briefingService.getHourlyBriefing();
    }

    @Scheduled(cron = "0 0 * * * *")
    @DeleteMapping("/briefing")
    public ResponseEntity<Void> deleteOldBriefing(){
        if(briefingService.deleteOldBriefing()){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.internalServerError().build();
    }
}
