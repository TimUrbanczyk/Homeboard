package com.homeboard.Service;

import com.homeboard.client.VRRClient;
import com.homeboard.data.Model.PublicTransport.StopEvent;
import com.homeboard.data.response.VRRResponse;
import org.springframework.stereotype.Service;

@Service
public class VRRService {

    private final VRRClient vrrClient;

    public VRRService(VRRClient vrrClient) {
        this.vrrClient = vrrClient;
    }

    public VRRResponse getCurrentTransportation(String stop){
        return vrrClient.getCurrentTransportation(stop);
    }
}

