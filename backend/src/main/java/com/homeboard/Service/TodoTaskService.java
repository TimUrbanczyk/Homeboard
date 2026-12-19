package com.homeboard.Service;

import com.homeboard.config.HomeboardProperties;
import com.homeboard.data.DTO.TodoDTO;
import com.homeboard.data.Model.TodoTask;
import org.springframework.stereotype.Service;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.UUID;

@Service
public class TodoTaskService {

    private final JsonMapper mapper;
    private final Path file;

    public TodoTaskService(JsonMapper mapper, HomeboardProperties properties) {
        this.mapper = mapper;
        this.file = properties.todoFile();
        try {
            Files.createDirectories(file.getParent());
            if (!Files.exists(file)) {
                mapper.writerWithDefaultPrettyPrinter()
                        .writeValue(file, new TodoDTO(new ArrayList<>()));
            }
        } catch (IOException e) {
            throw new UncheckedIOException("Datenverzeichnis konnte nicht angelegt werden", e);
        }
    }

    public TodoDTO getAllTodos() {
        if (!Files.exists(file)) {
            return new TodoDTO(new ArrayList<>());
        }
        try {
            return mapper.readValue(file, TodoDTO.class);
        } catch (Exception e) {
            e.printStackTrace();
            return new TodoDTO(new ArrayList<>());
        }
    }

    /** Legt eine neue Aufgabe an. Die ID vergibt immer der Server, nie der Client. */
    public TodoTask addTodoTask(TodoTask todoTask){
        todoTask.setId(UUID.randomUUID().toString());
        TodoDTO todoDTO = getAllTodos();
        todoDTO.getTodos().add(todoTask);
        saveTodoTasks(todoDTO);
        return todoTask;
    }

    public void RemoveTodaysTodoTasks(){
        LocalDate todaysDate = LocalDate.now();
        TodoDTO todoDTO = getAllTodos();
        todoDTO.getTodos().removeIf(todoTask -> todaysDate.equals(todoTask.getDueDate()));
        saveTodoTasks(todoDTO);
    }

    public void removeTodoTaskByID(String id){
        TodoDTO todoDTO = getAllTodos();
        todoDTO.getTodos().removeIf(todoTask -> todoTask.getId().equals(id));
        saveTodoTasks(todoDTO);
    }

    private void saveTodoTasks(TodoDTO todoDTO){
        try{
            mapper.writerWithDefaultPrettyPrinter()
                    .writeValue(file, todoDTO);
        }catch (Exception e){
            throw new UncheckedIOException("Todos konnten nicht gespeichert werden",
                    new IOException(e));
        }
    }
}
