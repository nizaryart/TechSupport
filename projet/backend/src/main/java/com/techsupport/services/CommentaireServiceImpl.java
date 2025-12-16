package com.techsupport.services;

import com.techsupport.dto.CommentaireCreateRequest;
import com.techsupport.dto.CommentaireDTO;
import com.techsupport.entities.Commentaire;
import com.techsupport.entities.Ticket;
import com.techsupport.entities.User;
import com.techsupport.repositories.CommentaireRepository;
import com.techsupport.repositories.TicketRepository;
import com.techsupport.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
public class CommentaireServiceImpl implements CommentaireService {
    
    private final CommentaireRepository commentaireRepository;
    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    
    @Override
    public CommentaireDTO createCommentaire(Long ticketId, Long auteurId, CommentaireCreateRequest request) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket non trouvé"));
        
        User auteur = userRepository.findById(auteurId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        
        Commentaire commentaire = Commentaire.builder()
                .contenu(request.getContenu())
                .ticket(ticket)
                .auteur(auteur)
                .build();
        
        return mapToDTO(commentaireRepository.save(commentaire));
    }
    
    @Override
    @Transactional(readOnly = true)
    public CommentaireDTO getCommentaireById(Long id) {
        Commentaire commentaire = commentaireRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Commentaire non trouvé"));
        return mapToDTO(commentaire);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<CommentaireDTO> getCommentairesByTicket(Long ticketId) {
        return commentaireRepository.findByTicketIdOrderByDateCreationAsc(ticketId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    public void deleteCommentaire(Long id) {
        if (!commentaireRepository.existsById(id)) {
            throw new RuntimeException("Commentaire non trouvé");
        }
        commentaireRepository.deleteById(id);
    }
    
    private CommentaireDTO mapToDTO(Commentaire commentaire) {
        return CommentaireDTO.builder()
                .id(commentaire.getId())
                .contenu(commentaire.getContenu())
                .dateCreation(commentaire.getDateCreation())
                .auteurId(commentaire.getAuteur().getId())
                .auteurUsername(commentaire.getAuteur().getUsername())
                .auteurNom(commentaire.getAuteur().getNom())
                .ticketId(commentaire.getTicket().getId())
                .build();
    }
}
