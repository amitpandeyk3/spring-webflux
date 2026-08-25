package com.example.dataprovider.relational;

import java.util.Map;

import org.springframework.r2dbc.core.DatabaseClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/relational")
public class RelationalHealthController {

    private final DatabaseClient databaseClient;

    public RelationalHealthController(DatabaseClient databaseClient) {
        this.databaseClient = databaseClient;
    }

    @GetMapping("/health")
    public Mono<Map<String, Object>> health() {
        return databaseClient.sql("SELECT 1 AS value")
                .map(row -> Map.<String, Object>of(
                        "driver", "r2dbc-h2",
                        "value", row.get("value", Integer.class)
                ))
                .one();
    }
}
