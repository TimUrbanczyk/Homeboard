package com.homeboard.data.DTO;

import com.homeboard.data.Model.TodoTask;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.ArrayList;

@Data
@NoArgsConstructor
public class TodoDTO {

    private ArrayList<TodoTask> todos;
    private LocalDate Date;

    public TodoDTO(ArrayList<TodoTask> todoTasks) {
        this.todos = todoTasks;
    }
}
