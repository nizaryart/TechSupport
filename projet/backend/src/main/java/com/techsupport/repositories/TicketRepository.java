package com.techsupport.repositories;

import com.techsupport.entities.Ticket;
import com.techsupport.entities.User;
import com.techsupport.enums.Priorite;
import com.techsupport.enums.Statut;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {
    
    List<Ticket> findByClient(User client);
    
    List<Ticket> findByClientId(Long clientId);
    
    List<Ticket> findByTechnicien(User technicien);
    
    List<Ticket> findByTechnicienId(Long technicienId);
    
    List<Ticket> findByStatut(Statut statut);
    
    List<Ticket> findByPriorite(Priorite priorite);
    
    List<Ticket> findByCategorieId(Long categorieId);
    
    List<Ticket> findByTechnicienIsNull();
    
    @Query("SELECT t FROM Ticket t WHERE t.titre LIKE %:keyword% OR t.description LIKE %:keyword%")
    List<Ticket> searchByKeyword(@Param("keyword") String keyword);
    
    @Query("SELECT t FROM Ticket t WHERE t.client.id = :clientId ORDER BY t.dateCreation DESC")
    List<Ticket> findByClientIdOrderByDateCreationDesc(@Param("clientId") Long clientId);
    
    @Query("SELECT COUNT(t) FROM Ticket t WHERE t.statut = :statut")
    Long countByStatut(@Param("statut") Statut statut);
    
    @Query("SELECT COUNT(t) FROM Ticket t WHERE t.technicien.id = :technicienId AND t.statut = :statut")
    Long countByTechnicienAndStatut(@Param("technicienId") Long technicienId, @Param("statut") Statut statut);
}
