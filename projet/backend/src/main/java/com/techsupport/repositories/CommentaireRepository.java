package com.techsupport.repositories;

import com.techsupport.entities.Commentaire;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CommentaireRepository extends JpaRepository<Commentaire, Long> {
    
    List<Commentaire> findByTicketId(Long ticketId);
    
    List<Commentaire> findByTicketIdOrderByDateCreationAsc(Long ticketId);
    
    List<Commentaire> findByAuteurId(Long auteurId);
    
    Long countByTicketId(Long ticketId);
}
