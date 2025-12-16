package com.techsupport.services;

import com.techsupport.dto.CommentaireCreateRequest;
import com.techsupport.dto.CommentaireDTO;
import java.util.List;

public interface CommentaireService {
    
    CommentaireDTO createCommentaire(Long ticketId, Long auteurId, CommentaireCreateRequest request);
    
    CommentaireDTO getCommentaireById(Long id);
    
    List<CommentaireDTO> getCommentairesByTicket(Long ticketId);
    
    void deleteCommentaire(Long id);
}
