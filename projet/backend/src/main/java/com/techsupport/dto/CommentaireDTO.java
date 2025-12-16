package com.techsupport.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CommentaireDTO {
    private Long id;
    private String contenu;
    private LocalDateTime dateCreation;
    private Long auteurId;
    private String auteurUsername;
    private String auteurNom;
    private Long ticketId;
}
