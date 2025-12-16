package com.techsupport.services;

import com.techsupport.dto.RegisterRequest;
import com.techsupport.dto.UserDTO;
import com.techsupport.entities.User;
import com.techsupport.enums.Role;
import java.util.List;
import java.util.Optional;

public interface UserService {
    
    User createUser(RegisterRequest request);
    
    User createUser(RegisterRequest request, Role role);
    
    UserDTO getUserById(Long id);
    
    UserDTO getUserByUsername(String username);
    
    List<UserDTO> getAllUsers();
    
    List<UserDTO> getUsersByRole(Role role);
    
    List<UserDTO> getActiveTechniciens();
    
    UserDTO updateUser(Long id, UserDTO userDTO);
    
    void deleteUser(Long id);
    
    void activateUser(Long id);
    
    void deactivateUser(Long id);
    
    boolean existsByUsername(String username);
    
    boolean existsByEmail(String email);
    
    Optional<User> findByUsername(String username);
}
