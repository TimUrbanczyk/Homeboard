package com.homeboard.client;

import com.homeboard.data.Model.Soccer.SoccerMatch;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.net.URISyntaxException;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.List;
import java.util.Map;

@Component
public class OpenLigaClient {

    private static final Map<String, Integer> TEAM_IDS = Map.of(
            "vfl bochum", 129
    );

    private final HttpClient httpClient = HttpClient.newBuilder().build();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public List<SoccerMatch> getRecentSoccerMatchesByName(String name){
        URI uri;
        int teamID = getTeamIDByName(name);
        try{
            uri = new URI("https://api.openligadb.de/getmatchesbyteamid/"+teamID+"/4/4"); // 4 Wochen zurück, 4 voraus (überbrückt Länderspielpausen)
        } catch (URISyntaxException e) {
            throw new RuntimeException(e);
        }
        HttpRequest request = HttpRequest
                .newBuilder()
                .uri(uri)
                .GET()
                .build();
        try{
            HttpResponse<String> response = httpClient
                    .send(request, HttpResponse.BodyHandlers.ofString());

            if(response.statusCode() != 200) {
                return List.of();
            }

            return mapToSoccerMatches(response.body());
        } catch (InterruptedException | IOException e) {
            throw new RuntimeException(e);
        }
    }

    private List<SoccerMatch> mapToSoccerMatches(String response){
        return List.of(objectMapper.readValue(response, SoccerMatch[].class));
    }

    private int getTeamIDByName(String name){
        Integer teamID = TEAM_IDS.get(name.toLowerCase());
        if (teamID == null) {
            throw new IllegalArgumentException("Unbekanntes Team: " + name);
        }
        return teamID;
    }
}
