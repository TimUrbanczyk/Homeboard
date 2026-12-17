package com.homeboard.Service;

import com.homeboard.client.VRRClient;
import com.homeboard.data.response.VRRResponse;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.concurrent.atomic.AtomicReference;

@Service
public class VRRService {


    private static final Duration CACHE_TTL = Duration.ofMinutes(1);

    private final VRRClient vrrClient;

    private final AtomicReference<CachedResponse> cache = new AtomicReference<>();

    public VRRService(VRRClient vrrClient) {
        this.vrrClient = vrrClient;
    }

    public VRRResponse getCurrentTransportation(String stop){
        CachedResponse cached = cache.get();
        if (cached != null && cached.isValidFor(stop)) {
            return cached.response();
        }

        // Bewusst ohne Lock: lieber zwei parallele Abfragen als blockierende
        // Anfragen, wenn der VRR langsam antwortet.
        VRRResponse response = vrrClient.getCurrentTransportation(stop);
        if (response != null) {
            cache.set(new CachedResponse(stop, response, Instant.now()));
        }
        return response;
    }

    private record CachedResponse(String stop, VRRResponse response, Instant fetchedAt) {

        boolean isValidFor(String stop){
            return this.stop.equals(stop)
                    && Duration.between(fetchedAt, Instant.now()).compareTo(CACHE_TTL) < 0;
        }
    }
}
