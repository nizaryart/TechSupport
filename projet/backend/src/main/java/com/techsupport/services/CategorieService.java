package com.techsupport.services;

import com.techsupport.entities.Categorie;
import java.util.List;

public interface CategorieService {
    
    Categorie createCategorie(Categorie categorie);
    
    Categorie getCategorieById(Long id);
    
    List<Categorie> getAllCategories();
    
    Categorie updateCategorie(Long id, Categorie categorie);
    
    void deleteCategorie(Long id);
    
    boolean existsByNom(String nom);
}
