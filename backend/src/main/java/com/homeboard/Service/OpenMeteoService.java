package com.homeboard.Service;

import com.homeboard.client.OpenMeteoClient;
import com.homeboard.data.response.OpenMeteoResponse;
import org.springframework.stereotype.Service;

@Service
public class OpenMeteoService {

    private final OpenMeteoClient openMeteoClient;

    public OpenMeteoService(OpenMeteoClient openMeteoClient) {
        this.openMeteoClient = openMeteoClient;
    }
    public OpenMeteoResponse getWeather(String lat, String lon) {
        return openMeteoClient.getWeather(lat, lon);
    }
}
