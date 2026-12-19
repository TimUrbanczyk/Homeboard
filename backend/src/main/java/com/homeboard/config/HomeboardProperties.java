package com.homeboard.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.nio.file.Path;

@ConfigurationProperties(prefix = "homeboard")
public record HomeboardProperties(Path dataDir) {

    public Path briefingDir() {
        return dataDir.resolve("Briefing");
    }

    public Path todoFile() {
        return dataDir.resolve("TodoTasks.json");
    }
}
