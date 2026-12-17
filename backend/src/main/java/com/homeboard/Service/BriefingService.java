package com.homeboard.Service;

import com.homeboard.data.Model.Briefing.Briefing;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.time.LocalTime;

@Service
public class BriefingService {

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final String PATH_TO_BRIEFING_FOLDER = "backend/src/main/resources/Briefing";

    public Briefing getHourlyBriefing(){
        String date = LocalDate.now().toString();
        int stunde = LocalTime.now().getHour();
        String newBriefingFileName = "Briefing-" + date + "-" + stunde + ".json";
        Path pathToNewBriefingFile = Path.of(PATH_TO_BRIEFING_FOLDER + "/" + newBriefingFileName);
        Briefing briefing = objectMapper.readValue(pathToNewBriefingFile, Briefing.class);
        return briefing;
    }

    @Scheduled(cron = "0 0 * * * *")
    public boolean deleteOldBriefing(){
        int stunde = LocalTime.now().getHour() - 1;
        LocalDate date = LocalDate.now();
        if(stunde == -1){
            date = date.minusDays(1);
            stunde = 23;
        }
        try {
            String newBriefingFileName = "Briefing-" + date + "-" + stunde + ".json";
            Path pathToTargetBriefingFile = Path.of(PATH_TO_BRIEFING_FOLDER, newBriefingFileName);
            Files.delete(pathToTargetBriefingFile);
            return true;
        }catch (IOException e){
            e.printStackTrace();
            return false;
        }
    }
}
