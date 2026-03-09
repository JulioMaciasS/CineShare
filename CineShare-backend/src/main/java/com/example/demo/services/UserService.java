package com.example.demo.services;

import com.example.demo.domain.UserDto;
import com.example.demo.domain.UserLoginDto;
import com.example.demo.models.User;
import com.example.demo.repositorys.UserRepository;
import com.example.demo.utils.JwtUtil;
import org.apache.juli.logging.Log;
import org.apache.juli.logging.LogFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;


@Service
public class UserService {
    @Autowired
    UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    private static final Log LOG = LogFactory.getLog(UserService.class);

    public Map<String, String> handleRegister(UserDto userReg) {
        Map<String, String> response = new HashMap<>();

        try {
            User newUser = register(userReg);

            response.put("status", "success");
            response.put("message", "Register successful for user: " + newUser.getEmail());
            response.put("username", newUser.getUsername());
            response.put("token", jwtUtil.generateToken(newUser.getEmail()));  // Generate JWT token
            response.put("email", newUser.getEmail());
            response.put("userId", newUser.getId().toString());
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }
        return response;
    }


    public User register(UserDto userReg) {
        Optional<User> user;

        // Find user by either username or email
        if (userReg.getEmail() != null) {
            user = userRepository.findByEmail(userReg.getEmail());
           if (user.isPresent()){
            throw new UsernameNotFoundException("This email is already being used");
           }
        }

        // Find user by either username or email
        if (userReg.getUsername() != null) {
            user = userRepository.findByUsername(userReg.getUsername().toLowerCase());
            if (user.isPresent()){
                throw new UsernameNotFoundException("This username is not available");
            }
        }
        User newUser = new User();
        try {
    newUser.setUsername(userReg.getUsername());
            assert userReg.getEmail() != null;
            newUser.setEmail(userReg.getEmail().toLowerCase());
    newUser.setPassword(passwordEncoder.encode(userReg.getPassword()));
    userRepository.save(newUser);
} catch (Exception e) {
    LOG.error("Failed to register user: " + userReg.getEmail(), e);
        }
        return newUser;
    }

    public Map<String, String> handleLogin(UserLoginDto userDto) {



        Map<String, String> response = new HashMap<>();
        try {
            Optional<User> user = login(userDto);
            response.put("status", "success");
            response.put("message", "Login successful for user: " + userDto.getEmail());
            assert user.isPresent();
            response.put("username",user.get().getUsername());
            response.put("token", jwtUtil.generateToken(userDto.getEmail()));
            response.put("email", user.get().getEmail());
            response.put("userId", user.get().getId().toString());
        } catch (UsernameNotFoundException | BadCredentialsException e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }
        return response;
    }

    public Optional<User> login(UserLoginDto userDto) {
        Optional<User> user = Optional.empty();

        // Find user by either username or email
        if (userDto.getEmail() != null) {
            user = userRepository.findByEmail(userDto.getEmail().toLowerCase());
        }

        // Throw exception if user is not found
        if (user.isEmpty()) {
            throw new UsernameNotFoundException("User not found");
        }

        // Verify the password
        if (!passwordEncoder.matches(userDto.getPassword(), user.get().getPassword())) {
            throw new BadCredentialsException("Invalid password");
        }

        return user;
    }

}
