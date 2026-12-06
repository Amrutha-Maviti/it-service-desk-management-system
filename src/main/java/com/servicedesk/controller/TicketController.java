package com.servicedesk.controller;

import com.servicedesk.model.Ticket;
import com.servicedesk.service.TicketService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "http://localhost:5173")
public class TicketController {

    private final TicketService service;

    public TicketController(TicketService service) {
        this.service = service;
    }

    @GetMapping
    public List<Ticket> getAllTickets() {
        return service.getAllTickets();
    }

    @GetMapping("/{id}")
    public Ticket getTicketById(@PathVariable Long id) {
        return service.getTicketById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Ticket createTicket(@Valid @RequestBody Ticket ticket) {
        return service.createTicket(ticket);
    }

    @PutMapping("/{id}")
    public Ticket updateTicket(
            @PathVariable Long id,
            @Valid @RequestBody Ticket ticket) {
        return service.updateTicket(id, ticket);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTicket(@PathVariable Long id) {
        service.deleteTicket(id);
    }

    @GetMapping("/status/{status}")
    public List<Ticket> getTicketsByStatus(
            @PathVariable String status) {
        return service.getTicketsByStatus(status);
    }

    @GetMapping("/priority/{priority}")
    public List<Ticket> getTicketsByPriority(
            @PathVariable String priority) {
        return service.getTicketsByPriority(priority);
    }
}
