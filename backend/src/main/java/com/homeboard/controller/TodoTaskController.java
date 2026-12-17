package com.homeboard.controller;

import com.homeboard.data.DTO.TodoDTO;
import com.homeboard.data.Model.TodoTask;
import com.homeboard.Service.TodoTaskService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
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

    @PostMapping("/todo")
    @ResponseStatus(HttpStatus.CREATED)
    public TodoTask addTodoTask(@RequestBody TodoTask todoTask) {
        return todoTaskService.addTodoTask(todoTask);
    }

    public void RemoveTodaysTodoTasks(){
        todoTaskService.RemoveTodaysTodoTasks();
    }

    @DeleteMapping("/todo/{id}")
    public void removeTodoTaskByID(@PathVariable String id){
        todoTaskService.removeTodoTaskByID(id);
    }
}
