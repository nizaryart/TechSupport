package com.techsupport.dto;

import com.techsupport.enums.Priorite;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TicketCreateRequest {
    @NotBlank(message = "Le titre est obligatoire")
    private String titre;
    
    @NotBlank(message = "La description est obligatoire")
    private String description;
    
    private Priorite priorite;
    private Long categorieId;
}
