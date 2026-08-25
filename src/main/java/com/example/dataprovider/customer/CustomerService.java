package com.example.dataprovider.customer;

import java.time.Instant;

import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
public class CustomerService {

    private static final String DEFAULT_STATUS = "ACTIVE";

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public Flux<Customer> findAll(String status) {
        if (status == null || status.isBlank()) {
            return customerRepository.findAll();
        }
        return customerRepository.findByStatusIgnoreCase(status);
    }

    public Mono<Customer> findById(String id) {
        return customerRepository.findById(id);
    }

    public Mono<Customer> create(CustomerRequest request) {
        Customer customer = new Customer(
                null,
                request.name(),
                request.email(),
                normalizeStatus(request.status()),
                Instant.now()
        );
        return customerRepository.save(customer);
    }

    public Mono<Customer> update(String id, CustomerRequest request) {
        return customerRepository.findById(id)
                .map(existing -> {
                    existing.setName(request.name());
                    existing.setEmail(request.email());
                    existing.setStatus(normalizeStatus(request.status()));
                    return existing;
                })
                .flatMap(customerRepository::save);
    }

    public Mono<Void> delete(String id) {
        return customerRepository.deleteById(id);
    }

    private String normalizeStatus(String status) {
        if (status == null || status.isBlank()) {
            return DEFAULT_STATUS;
        }
        return status.trim().toUpperCase();
    }
}
