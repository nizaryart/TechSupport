package com.techsupport.controllers;

import com.techsupport.dto.TicketCreateRequest;
import com.techsupport.dto.TicketDTO;
import com.techsupport.enums.Priorite;
import com.techsupport.enums.Statut;
import com.techsupport.security.CustomUserDetails;
import com.techsupport.services.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {
    
    private final TicketService ticketService;
    
    @PostMapping
    public ResponseEntity<TicketDTO> createTicket(
            @Valid @RequestBody TicketCreateRequest request,
            Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        TicketDTO ticket = ticketService.createTicket(request, userDetails.getUserId());
        return ResponseEntity.ok(ticket);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<TicketDTO> getTicket(@PathVariable Long id) {
        return ResponseEntity.ok(ticketService.getTicketById(id));
    }
    
    @GetMapping
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'ADMIN')")
    public ResponseEntity<List<TicketDTO>> getAllTickets() {
        return ResponseEntity.ok(ticketService.getAllTickets());
    }
    
    @GetMapping("/mes-tickets")
    public ResponseEntity<List<TicketDTO>> getMesTickets(Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        return ResponseEntity.ok(ticketService.getTicketsByClient(userDetails.getUserId()));
    }
    
    @GetMapping("/assignes")
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'ADMIN')")
    public ResponseEntity<List<TicketDTO>> getMesTicketsAssignes(Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        return ResponseEntity.ok(ticketService.getTicketsByTechnicien(userDetails.getUserId()));
    }
    
    @GetMapping("/non-assignes")
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'ADMIN')")
    public ResponseEntity<List<TicketDTO>> getTicketsNonAssignes() {
        return ResponseEntity.ok(ticketService.getTicketsNonAssignes());
    }
    
    @GetMapping("/statut/{statut}")
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'ADMIN')")
    public ResponseEntity<List<TicketDTO>> getTicketsByStatut(@PathVariable Statut statut) {
        return ResponseEntity.ok(ticketService.getTicketsByStatut(statut));
    }
    
    @GetMapping("/priorite/{priorite}")
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'ADMIN')")
    public ResponseEntity<List<TicketDTO>> getTicketsByPriorite(@PathVariable Priorite priorite) {
        return ResponseEntity.ok(ticketService.getTicketsByPriorite(priorite));
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<TicketDTO>> searchTickets(@RequestParam String keyword) {
        return ResponseEntity.ok(ticketService.searchTickets(keyword));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<TicketDTO> updateTicket(
            @PathVariable Long id,
            @RequestBody TicketDTO ticketDTO) {
        return ResponseEntity.ok(ticketService.updateTicket(id, ticketDTO));
    }
    
    @PutMapping("/{id}/assigner/{technicienId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TicketDTO> assignerTechnicien(
            @PathVariable Long id,
            @PathVariable Long technicienId) {
        return ResponseEntity.ok(ticketService.assignerTechnicien(id, technicienId));
    }
    
    @PutMapping("/{id}/prendre")
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'ADMIN')")
    public ResponseEntity<TicketDTO> prendreEnCharge(
            @PathVariable Long id,
            Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        return ResponseEntity.ok(ticketService.assignerTechnicien(id, userDetails.getUserId()));
    }
    
    @PutMapping("/{id}/statut/{statut}")
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'ADMIN')")
    public ResponseEntity<TicketDTO> changerStatut(
            @PathVariable Long id,
            @PathVariable Statut statut) {
        return ResponseEntity.ok(ticketService.changerStatut(id, statut));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteTicket(@PathVariable Long id) {
        ticketService.deleteTicket(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/statistiques")
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'ADMIN')")
    public ResponseEntity<Map<String, Long>> getStatistiques() {
        return ResponseEntity.ok(ticketService.getStatistiques());
    }
    
    @GetMapping("/mes-statistiques")
    @PreAuthorize("hasAnyRole('TECHNICIEN', 'ADMIN')")
    public ResponseEntity<Map<String, Long>> getMesStatistiques(Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        return ResponseEntity.ok(ticketService.getStatistiquesTechnicien(userDetails.getUserId()));
    }
}
