package com.example.dataprovider.customer;

import java.time.Instant;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import reactor.core.publisher.Flux;

@Configuration
public class CustomerDataLoader {

    @Bean
    CommandLineRunner seedCustomers(CustomerRepository customerRepository) {
        return args -> customerRepository.count()
                .filter(count -> count == 0)
                .flatMapMany(count -> Flux.just(
                        new Customer(null, "Ada Lovelace", "ada@example.com", "ACTIVE", Instant.now()),
                        new Customer(null, "Grace Hopper", "grace@example.com", "ACTIVE", Instant.now()),
                        new Customer(null, "Katherine Johnson", "katherine@example.com", "INACTIVE", Instant.now())
                ))
                .flatMap(customerRepository::save)
                .then()
                .block();
    }
}
