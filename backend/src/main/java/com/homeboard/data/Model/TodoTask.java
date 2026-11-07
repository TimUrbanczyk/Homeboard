package com.homeboard.data.Model;

import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
public class TodoTask {
    private String id = UUID.randomUUID().toString();
    private String name;
    private int importance;
    private LocalDate dueDate;
}
