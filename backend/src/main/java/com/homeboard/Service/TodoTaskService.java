package com.homeboard.Service;

import com.homeboard.data.DTO.TodoDTO;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.time.LocalDate;
import java.util.ArrayList;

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
            return mapper.readValue(file.getFilePath(), TodoDTO.class);
        }catch (IOException e){
            e.printStackTrace();
            return new TodoDTO(new ArrayList<>());
        }
    }

    public void RemoveTodaysTodoTasks(){
        LocalDate todaysDate = LocalDate.now();
        TodoDTO todoDTO = getAllTodos();
        todoDTO.getTodos().removeIf(todoTask -> todaysDate.equals(todoTask.getDueDate()));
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
