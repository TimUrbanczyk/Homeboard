package com.homeboard.controller;

import com.homeboard.Service.VRRService;
import com.homeboard.data.response.VRRResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class VRRController {

    private final VRRService vrrService;

    public VRRController(VRRService vrrService) {
        this.vrrService = vrrService;
    }

    @GetMapping("/stop")
    public VRRResponse getTransportationInfo() {
        return vrrService.getCurrentTransportation("Knoopstr");
    }
}
