package com.techsupport.services;

import com.techsupport.dto.TicketCreateRequest;
import com.techsupport.dto.TicketDTO;
import com.techsupport.entities.Categorie;
import com.techsupport.entities.Ticket;
import com.techsupport.entities.User;
import com.techsupport.enums.Priorite;
import com.techsupport.enums.Role;
import com.techsupport.enums.Statut;
import com.techsupport.repositories.CategorieRepository;
import com.techsupport.repositories.TicketRepository;
import com.techsupport.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
public class TicketServiceImpl implements TicketService {
    
    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    private final CategorieRepository categorieRepository;
    
    @Override
    public TicketDTO createTicket(TicketCreateRequest request, Long clientId) {
        User client = userRepository.findById(clientId)
                .orElseThrow(() -> new RuntimeException("Client non trouvé"));
        
        Ticket ticket = Ticket.builder()
                .titre(request.getTitre())
                .description(request.getDescription())
                .priorite(request.getPriorite() != null ? request.getPriorite() : Priorite.MOYENNE)
                .statut(Statut.OUVERT)
                .client(client)
                .build();
        
        if (request.getCategorieId() != null) {
            Categorie categorie = categorieRepository.findById(request.getCategorieId())
                    .orElseThrow(() -> new RuntimeException("Catégorie non trouvée"));
            ticket.setCategorie(categorie);
        }
        
        return mapToDTO(ticketRepository.save(ticket));
    }
    
    @Override
    @Transactional(readOnly = true)
    public TicketDTO getTicketById(Long id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket non trouvé"));
        return mapToDTO(ticket);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TicketDTO> getAllTickets() {
        return ticketRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TicketDTO> getTicketsByClient(Long clientId) {
        return ticketRepository.findByClientIdOrderByDateCreationDesc(clientId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TicketDTO> getTicketsByTechnicien(Long technicienId) {
        return ticketRepository.findByTechnicienId(technicienId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TicketDTO> getTicketsByStatut(Statut statut) {
        return ticketRepository.findByStatut(statut).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TicketDTO> getTicketsByPriorite(Priorite priorite) {
        return ticketRepository.findByPriorite(priorite).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TicketDTO> getTicketsNonAssignes() {
        return ticketRepository.findByTechnicienIsNull().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<TicketDTO> searchTickets(String keyword) {
        return ticketRepository.searchByKeyword(keyword).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    public TicketDTO updateTicket(Long id, TicketDTO ticketDTO) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ticket non trouvé"));
        
        if (ticketDTO.getTitre() != null) ticket.setTitre(ticketDTO.getTitre());
        if (ticketDTO.getDescription() != null) ticket.setDescription(ticketDTO.getDescription());
        if (ticketDTO.getPriorite() != null) ticket.setPriorite(ticketDTO.getPriorite());
        
        if (ticketDTO.getCategorieId() != null) {
            Categorie categorie = categorieRepository.findById(ticketDTO.getCategorieId())
                    .orElseThrow(() -> new RuntimeException("Catégorie non trouvée"));
            ticket.setCategorie(categorie);
        }
        
        return mapToDTO(ticketRepository.save(ticket));
    }
    
    @Override
    public TicketDTO assignerTechnicien(Long ticketId, Long technicienId) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket non trouvé"));
        
        User technicien = userRepository.findById(technicienId)
                .orElseThrow(() -> new RuntimeException("Technicien non trouvé"));
        
        if (technicien.getRole() != Role.TECHNICIEN && technicien.getRole() != Role.ADMIN) {
            throw new RuntimeException("L'utilisateur n'est pas un technicien");
        }
        
        ticket.setTechnicien(technicien);
        if (ticket.getStatut() == Statut.OUVERT) {
            ticket.setStatut(Statut.EN_COURS);
        }
        
        return mapToDTO(ticketRepository.save(ticket));
    }
    
    @Override
    public TicketDTO changerStatut(Long ticketId, Statut statut) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket non trouvé"));
        
        ticket.setStatut(statut);
        
        if (statut == Statut.RESOLU || statut == Statut.CLOTURE) {
            ticket.setDateResolution(LocalDateTime.now());
        }
        
        return mapToDTO(ticketRepository.save(ticket));
    }
    
    @Override
    public void deleteTicket(Long id) {
        if (!ticketRepository.existsById(id)) {
            throw new RuntimeException("Ticket non trouvé");
        }
        ticketRepository.deleteById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Map<String, Long> getStatistiques() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("total", ticketRepository.count());
        stats.put("ouverts", ticketRepository.countByStatut(Statut.OUVERT));
        stats.put("enCours", ticketRepository.countByStatut(Statut.EN_COURS));
        stats.put("enAttente", ticketRepository.countByStatut(Statut.EN_ATTENTE));
        stats.put("resolus", ticketRepository.countByStatut(Statut.RESOLU));
        stats.put("clotures", ticketRepository.countByStatut(Statut.CLOTURE));
        stats.put("nonAssignes", (long) ticketRepository.findByTechnicienIsNull().size());
        return stats;
    }
    
    @Override
    @Transactional(readOnly = true)
    public Map<String, Long> getStatistiquesTechnicien(Long technicienId) {
        Map<String, Long> stats = new HashMap<>();
        stats.put("total", (long) ticketRepository.findByTechnicienId(technicienId).size());
        stats.put("enCours", ticketRepository.countByTechnicienAndStatut(technicienId, Statut.EN_COURS));
        stats.put("resolus", ticketRepository.countByTechnicienAndStatut(technicienId, Statut.RESOLU));
        return stats;
    }
    
    private TicketDTO mapToDTO(Ticket ticket) {
        TicketDTO dto = TicketDTO.builder()
                .id(ticket.getId())
                .titre(ticket.getTitre())
                .description(ticket.getDescription())
                .dateCreation(ticket.getDateCreation())
                .dateMiseAJour(ticket.getDateMiseAJour())
                .dateResolution(ticket.getDateResolution())
                .statut(ticket.getStatut())
                .priorite(ticket.getPriorite())
                .clientId(ticket.getClient().getId())
                .clientUsername(ticket.getClient().getUsername())
                .clientNom(ticket.getClient().getNom())
                .nombreCommentaires(ticket.getCommentaires() != null ? ticket.getCommentaires().size() : 0)
                .build();
        
        if (ticket.getTechnicien() != null) {
            dto.setTechnicienId(ticket.getTechnicien().getId());
            dto.setTechnicienUsername(ticket.getTechnicien().getUsername());
            dto.setTechnicienNom(ticket.getTechnicien().getNom());
        }
        
        if (ticket.getCategorie() != null) {
            dto.setCategorieId(ticket.getCategorie().getId());
            dto.setCategorieNom(ticket.getCategorie().getNom());
        }
        
        return dto;
    }
}
