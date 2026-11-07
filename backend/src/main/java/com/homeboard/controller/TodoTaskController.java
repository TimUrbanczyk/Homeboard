package com.homeboard.controller;

import com.homeboard.data.DTO.TodoDTO;
import com.homeboard.Service.TodoTaskService;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TodoTaskController {

    private final TodoTaskService todoTaskService;

    public TodoTaskController(TodoTaskService todoTaskService) {
        this.todoTaskService = todoTaskService;
    }

    @GetMapping("/todo")
    public TodoDTO getAllTodos() {
        return todoTaskService.getAllTodos();
    }

    public void RemoveTodaysTodoTasks(){
        todoTaskService.RemoveTodaysTodoTasks();
    }

    @DeleteMapping("/todo/{id}")
    public void removeTodoTaskByID(@PathVariable String id){
        todoTaskService.removeTodoTaskByID(id);
    }
}
