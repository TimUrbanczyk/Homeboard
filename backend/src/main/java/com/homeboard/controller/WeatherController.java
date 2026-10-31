package com.homeboard.controller;

import com.homeboard.Service.OpenMeteoService;
import com.homeboard.client.OpenMeteoClient;
import com.homeboard.data.response.OpenMeteoResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class WeatherController {

    private final OpenMeteoService openMeteoService;

    public WeatherController(OpenMeteoService openMeteoService) {
        this.openMeteoService = openMeteoService;
    }

    @GetMapping("/api/weather")
    public ResponseEntity<OpenMeteoResponse> getWeather() {
        OpenMeteoResponse weather = openMeteoService.getWeather("51.48", "7.22");
        if (weather == null) {
            return ResponseEntity.status(502).build();
        }
        return ResponseEntity.ok(weather);
    }

    @GetMapping("/test")
    public String ggetWeather(){
        return "Hallo";
    }
}
