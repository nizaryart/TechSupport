package com.techsupport.entities;

import com.techsupport.enums.Role;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class User {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Le nom d'utilisateur est obligatoire")
    @Size(min = 3, max = 50)
    @Column(unique = true, nullable = false)
    private String username;
    
    @NotBlank(message = "Le mot de passe est obligatoire")
    @Column(nullable = false)
    private String password;
    
    @NotBlank(message = "L'email est obligatoire")
    @Email(message = "Format email invalide")
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(length = 50)
    private String nom;
    
    @Column(length = 50)
    private String prenom;
    
    @Column(length = 20)
    private String telephone;
    
    @Column(name = "date_creation")
    private LocalDateTime dateCreation;
    
    @Column(name = "actif")
    private Boolean actif = true;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;
    
    @OneToMany(mappedBy = "client", cascade = CascadeType.ALL)
    private List<Ticket> ticketsClient = new ArrayList<>();
    
    @OneToMany(mappedBy = "technicien")
    private List<Ticket> ticketsTechnicien = new ArrayList<>();
    
    @OneToMany(mappedBy = "auteur", cascade = CascadeType.ALL)
    private List<Commentaire> commentaires = new ArrayList<>();
    
    @PrePersist
    protected void onCreate() {
        dateCreation = LocalDateTime.now();
        if (actif == null) actif = true;
    }
}
