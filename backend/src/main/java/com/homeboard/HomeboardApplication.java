package com.homeboard;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class HomeboardApplication {

    public static void main(String[] args) {
        SpringApplication.run(HomeboardApplication.class, args);
    }

}
