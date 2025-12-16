package com.techsupport.dto;

import com.techsupport.enums.Priorite;
import com.techsupport.enums.Statut;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketDTO {
    private Long id;
    private String titre;
    private String description;
    private LocalDateTime dateCreation;
    private LocalDateTime dateMiseAJour;
    private LocalDateTime dateResolution;
    private Statut statut;
    private Priorite priorite;
    
    private Long clientId;
    private String clientUsername;
    private String clientNom;
    
    private Long technicienId;
    private String technicienUsername;
    private String technicienNom;
    
    private Long categorieId;
    private String categorieNom;
    
    private int nombreCommentaires;
}
