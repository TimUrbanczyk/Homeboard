package com.homeboard.Service;

import com.homeboard.config.HomeboardProperties;
import com.homeboard.data.Model.Briefing.Briefing;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.time.LocalTime;

@Service
public class BriefingService {

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final Path briefingDir;

    public BriefingService(HomeboardProperties properties) {
        this.briefingDir = properties.briefingDir();
        try {
            Files.createDirectories(briefingDir);
        } catch (IOException e) {
            throw new UncheckedIOException("Briefing-Verzeichnis konnte nicht angelegt werden", e);
        }
    }

    public Briefing getHourlyBriefing(){
        return objectMapper.readValue(briefingDir.resolve(fileNameFor(LocalDate.now(), LocalTime.now().getHour())).toFile(), Briefing.class);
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
            Files.delete(briefingDir.resolve(fileNameFor(date, stunde)));
            return true;
        }catch (IOException e){
            e.printStackTrace();
            return false;
        }
    }

    private String fileNameFor(LocalDate date, int hour){
        return "Briefing-" + date + "-" + hour + ".json";
    }
}
