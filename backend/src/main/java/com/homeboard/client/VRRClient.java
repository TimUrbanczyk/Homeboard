package com.homeboard.client;

import com.homeboard.data.response.VRRResponse;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.time.Duration;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

@Component
public class VRRClient {

    private static final Duration TIMEOUT = Duration.ofSeconds(10);

    private HttpClient httpClient = HttpClient.newBuilder().connectTimeout(TIMEOUT).build();
    private ObjectMapper mapper = new ObjectMapper();

    public VRRResponse getCurrentTransportation(String stop){
       URI uri;
       try{
           uri = new URI("https://efa.vrr.de/standard/XML_DM_REQUEST?outputFormat=rapidJSON&" +
                   "type_dm=stop&name_dm=Bochum%20Knoopstra%C3%9Fe&mode=direct&useRealtime=1&limit=10");
       }catch (Exception e){
           e.printStackTrace();
           return new VRRResponse();
       }
        HttpRequest request = HttpRequest
                .newBuilder()
                .uri(uri)
                .timeout(TIMEOUT)
                .GET()
                .build();
       try{
           HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
           if(response.statusCode() != 200) {
               return null;
           }

           return mapToVRRResponse(response.body());
       } catch (IOException| InterruptedException e) {
           throw new RuntimeException(e);
       }

    }

    private VRRResponse mapToVRRResponse(String response){
        return mapper.readValue(response, VRRResponse.class);
    }
}
