package com.servicedesk.service;

import com.servicedesk.model.Ticket;
import com.servicedesk.repository.TicketRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.util.List;

@Service
public class TicketService {

    private final TicketRepository repository;

    public TicketService(TicketRepository repository) {
        this.repository = repository;
    }

    public List<Ticket> getAllTickets() {
        return repository.findAll();
    }

    public Ticket getTicketById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Ticket not found"));
    }

    public Ticket createTicket(Ticket ticket) {
        ticket.setId(null);
        ticket.setStatus("Open");

        if (ticket.getPriority() == null) {
            ticket.setPriority("Medium");
        }

        return repository.save(ticket);
    }

    public Ticket updateTicket(Long id, Ticket details) {

        Ticket ticket = getTicketById(id);

        ticket.setTitle(details.getTitle());
        ticket.setDescription(details.getDescription());
        ticket.setPriority(details.getPriority());
        ticket.setStatus(details.getStatus());
        ticket.setAssignedTo(details.getAssignedTo());
        ticket.setReportedBy(details.getReportedBy());

        return repository.save(ticket);
    }

    public void deleteTicket(Long id) {
        repository.delete(getTicketById(id));
    }

    public List<Ticket> getTicketsByStatus(String status) {
        return repository.findByStatus(status);
    }

    public List<Ticket> getTicketsByPriority(String priority) {
        return repository.findByPriority(priority);
    }
}
