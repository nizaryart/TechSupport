package com.techsupport.services;

import com.techsupport.dto.TicketCreateRequest;
import com.techsupport.dto.TicketDTO;
import com.techsupport.enums.Priorite;
import com.techsupport.enums.Statut;
import java.util.List;
import java.util.Map;

public interface TicketService {
    
    TicketDTO createTicket(TicketCreateRequest request, Long clientId);
    
    TicketDTO getTicketById(Long id);
    
    List<TicketDTO> getAllTickets();
    
    List<TicketDTO> getTicketsByClient(Long clientId);
    
    List<TicketDTO> getTicketsByTechnicien(Long technicienId);
    
    List<TicketDTO> getTicketsByStatut(Statut statut);
    
    List<TicketDTO> getTicketsByPriorite(Priorite priorite);
    
    List<TicketDTO> getTicketsNonAssignes();
    
    List<TicketDTO> searchTickets(String keyword);
    
    TicketDTO updateTicket(Long id, TicketDTO ticketDTO);
    
    TicketDTO assignerTechnicien(Long ticketId, Long technicienId);
    
    TicketDTO changerStatut(Long ticketId, Statut statut);
    
    void deleteTicket(Long id);
    
    Map<String, Long> getStatistiques();
    
    Map<String, Long> getStatistiquesTechnicien(Long technicienId);
}
