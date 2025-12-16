package com.techsupport.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CommentaireCreateRequest {
    @NotBlank(message = "Le contenu est obligatoire")
    private String contenu;
}
