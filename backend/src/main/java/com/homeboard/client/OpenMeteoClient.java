package com.homeboard.client;


import com.homeboard.data.response.OpenMeteoResponse;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.net.URISyntaxException;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

@Component
public class OpenMeteoClient {

    private HttpClient httpClient = HttpClient.newBuilder().build();
    private final ObjectMapper mapper = new ObjectMapper();

    public OpenMeteoClient() throws URISyntaxException {
    }

    public OpenMeteoResponse getWeather(String lat, String lon) {
        URI uri;
        try{
            uri = new URI("https://api.open-meteo.com/v1/forecast?latitude="+ lat +
                    "&longitude="+ lon +"&current=temperature_2m,is_day,rain,snowfall,cloud_cover");
        }catch (URISyntaxException e){
            e.printStackTrace();
            return null;
        }

        HttpRequest request = HttpRequest
                .newBuilder()
                .uri(uri)
                .GET()
                .build();

        try {
            HttpResponse<String> response = httpClient
                    .send(request, HttpResponse.BodyHandlers.ofString());

            if(response.statusCode() != 200) {
                return null;
            }

            return mapper.readValue(response.body(), OpenMeteoResponse.class);
        }catch (IOException | InterruptedException e) {
            e.printStackTrace();
        }

        return null;
    }
}
