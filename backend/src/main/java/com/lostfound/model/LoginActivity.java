package com.lostfound.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="login_activity")
public class LoginActivity {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @ManyToOne(optional=false) @JoinColumn(name="user_id") public User user;
 @Column(nullable=false) public LocalDateTime loginAt=LocalDateTime.now();
 public LoginActivity(){}
 public LoginActivity(User user){this.user=user;this.loginAt=LocalDateTime.now();}
}
