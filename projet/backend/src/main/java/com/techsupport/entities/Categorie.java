package com.techsupport.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "categories")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Categorie {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Le nom de la catégorie est obligatoire")
    @Column(unique = true, nullable = false, length = 100)
    private String nom;
    
    @Column(length = 500)
    private String description;
    
    @OneToMany(mappedBy = "categorie")
    private List<Ticket> tickets = new ArrayList<>();
}
