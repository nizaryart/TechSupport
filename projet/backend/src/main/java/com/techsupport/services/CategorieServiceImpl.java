package com.techsupport.services;

import com.techsupport.entities.Categorie;
import com.techsupport.repositories.CategorieRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class CategorieServiceImpl implements CategorieService {
    
    private final CategorieRepository categorieRepository;
    
    @Override
    public Categorie createCategorie(Categorie categorie) {
        if (categorieRepository.existsByNom(categorie.getNom())) {
            throw new RuntimeException("Cette catégorie existe déjà");
        }
        return categorieRepository.save(categorie);
    }
    
    @Override
    @Transactional(readOnly = true)
    public Categorie getCategorieById(Long id) {
        return categorieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Catégorie non trouvée"));
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<Categorie> getAllCategories() {
        return categorieRepository.findAll();
    }
    
    @Override
    public Categorie updateCategorie(Long id, Categorie categorieDetails) {
        Categorie categorie = getCategorieById(id);
        
        if (!categorie.getNom().equals(categorieDetails.getNom()) 
            && categorieRepository.existsByNom(categorieDetails.getNom())) {
            throw new RuntimeException("Cette catégorie existe déjà");
        }
        
        categorie.setNom(categorieDetails.getNom());
        categorie.setDescription(categorieDetails.getDescription());
        
        return categorieRepository.save(categorie);
    }
    
    @Override
    public void deleteCategorie(Long id) {
        if (!categorieRepository.existsById(id)) {
            throw new RuntimeException("Catégorie non trouvée");
        }
        categorieRepository.deleteById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public boolean existsByNom(String nom) {
        return categorieRepository.existsByNom(nom);
    }
}
