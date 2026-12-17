package com.homeboard.Service;

import com.homeboard.data.DTO.TodoDTO;
import com.homeboard.data.Model.TodoTask;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.UUID;

@Service
public class TodoTaskService {

    private final JsonMapper mapper;
    private final ClassPathResource file = new ClassPathResource("TodoTasks.json");

    public TodoTaskService(JsonMapper mapper) {
        this.mapper = mapper;
    }

    public TodoDTO getAllTodos() {
        if(!file.exists()) {
            return new TodoDTO(new ArrayList<>());
        }
        try {
            TodoDTO todoDTO = mapper.readValue(file.getFilePath(), TodoDTO.class);
            saveTodoTasks(todoDTO);
            return todoDTO;
        }catch (IOException e){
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
                    .writeValue(file.getFilePath(), todoDTO);
        }catch (IOException e){
            throw new UncheckedIOException("Todos konnten nicht gespeichert werden", e);
        }
    }
}
