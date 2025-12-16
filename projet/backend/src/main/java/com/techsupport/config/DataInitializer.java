package com.techsupport.config;

import com.techsupport.entities.Categorie;
import com.techsupport.entities.User;
import com.techsupport.enums.Role;
import com.techsupport.repositories.CategorieRepository;
import com.techsupport.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {
    
    private final UserRepository userRepository;
    private final CategorieRepository categorieRepository;
    private final PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) {
        initCategories();
        initUsers();
    }
    
    private void initCategories() {
        if (categorieRepository.count() == 0) {
            log.info("Initialisation des catégories...");
            
            categorieRepository.save(Categorie.builder()
                    .nom("Problème matériel")
                    .description("Problèmes liés au matériel informatique")
                    .build());
            
            categorieRepository.save(Categorie.builder()
                    .nom("Problème logiciel")
                    .description("Problèmes liés aux logiciels et applications")
                    .build());
            
            categorieRepository.save(Categorie.builder()
                    .nom("Problème réseau")
                    .description("Problèmes de connexion et réseau")
                    .build());
            
            categorieRepository.save(Categorie.builder()
                    .nom("Demande d'installation")
                    .description("Demandes d'installation de logiciels ou matériel")
                    .build());
            
            categorieRepository.save(Categorie.builder()
                    .nom("Demande d'information")
                    .description("Questions et demandes d'information")
                    .build());
            
            categorieRepository.save(Categorie.builder()
                    .nom("Autre")
                    .description("Autres types de demandes")
                    .build());
            
            log.info("Catégories initialisées avec succès");
        }
    }
    
    private void initUsers() {
        if (userRepository.count() == 0) {
            log.info("Initialisation des utilisateurs par défaut...");
            
            // Admin
            userRepository.save(User.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("admin123"))
                    .email("admin@techsupport.com")
                    .nom("Administrateur")
                    .prenom("System")
                    .role(Role.ADMIN)
                    .actif(true)
                    .build());
            
            // Technicien
            userRepository.save(User.builder()
                    .username("technicien")
                    .password(passwordEncoder.encode("tech123"))
                    .email("tech@techsupport.com")
                    .nom("Dupont")
                    .prenom("Jean")
                    .role(Role.TECHNICIEN)
                    .actif(true)
                    .build());
            
            // Client
            userRepository.save(User.builder()
                    .username("client")
                    .password(passwordEncoder.encode("client123"))
                    .email("client@example.com")
                    .nom("Martin")
                    .prenom("Pierre")
                    .role(Role.CLIENT)
                    .actif(true)
                    .build());
            
            log.info("Utilisateurs par défaut créés:");
            log.info("  - admin / admin123 (ADMIN)");
            log.info("  - technicien / tech123 (TECHNICIEN)");
            log.info("  - client / client123 (CLIENT)");
        }
    }
}
