package com.homeboard.controller;

import com.homeboard.client.OpenMeteoClient;
import com.homeboard.data.response.OpenMeteoResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class WeatherController {

    private final OpenMeteoClient openMeteoClient;

    public WeatherController(OpenMeteoClient openMeteoClient) {
        this.openMeteoClient = openMeteoClient;
    }

    @GetMapping("/api/weather")
    public ResponseEntity<OpenMeteoResponse> getWeather() {
        OpenMeteoResponse weather = openMeteoClient.getWeather("51.48", "7.22");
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
