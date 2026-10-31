package com.homeboard.data.Model;

import lombok.Data;

import java.time.LocalDate;

@Data
public class TodoTask {
    private String name;
    private int importance;
    private LocalDate dueDate;
}
