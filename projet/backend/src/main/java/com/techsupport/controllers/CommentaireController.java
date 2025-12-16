package com.techsupport.controllers;

import com.techsupport.dto.CommentaireCreateRequest;
import com.techsupport.dto.CommentaireDTO;
import com.techsupport.security.CustomUserDetails;
import com.techsupport.services.CommentaireService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tickets/{ticketId}/commentaires")
@RequiredArgsConstructor
public class CommentaireController {
    
    private final CommentaireService commentaireService;
    
    @GetMapping
    public ResponseEntity<List<CommentaireDTO>> getCommentaires(@PathVariable Long ticketId) {
        return ResponseEntity.ok(commentaireService.getCommentairesByTicket(ticketId));
    }
    
    @PostMapping
    public ResponseEntity<CommentaireDTO> createCommentaire(
            @PathVariable Long ticketId,
            @Valid @RequestBody CommentaireCreateRequest request,
            Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        CommentaireDTO commentaire = commentaireService.createCommentaire(
                ticketId, userDetails.getUserId(), request);
        return ResponseEntity.ok(commentaire);
    }
    
    @DeleteMapping("/{commentaireId}")
    public ResponseEntity<Void> deleteCommentaire(
            @PathVariable Long ticketId,
            @PathVariable Long commentaireId) {
        commentaireService.deleteCommentaire(commentaireId);
        return ResponseEntity.noContent().build();
    }
}
