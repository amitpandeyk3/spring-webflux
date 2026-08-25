package com.example.dataprovider.customer;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.reactive.AutoConfigureWebTestClient;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.reactive.server.WebTestClient;

@SpringBootTest
@AutoConfigureWebTestClient
class  CustomerControllerTest {

    @Autowired
    private WebTestClient webTestClient;

    @Test
    void createsAndReadsCustomer() {
        CustomerRequest request = new CustomerRequest("Margaret Hamilton", "margaret@example.com", "active");

        String id = webTestClient.post()
                .uri("/api/customers")
                .bodyValue(request)
                .exchange()
                .expectStatus().isCreated()
                .expectBody(Customer.class)
                .returnResult()
                .getResponseBody()
                .getId();

        webTestClient.get()
                .uri("/api/customers/{id}", id)
                .exchange()
                .expectStatus().isOk()
                .expectBody()
                .jsonPath("$.email").isEqualTo("margaret@example.com")
                .jsonPath("$.status").isEqualTo("ACTIVE");
    }

    @Test
    void returnsNotFoundForMissingCustomer() {
        webTestClient.get()
                .uri("/api/customers/{id}", "missing")
                .exchange()
                .expectStatus().isNotFound();
    }
}
