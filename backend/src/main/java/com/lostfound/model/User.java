package com.lostfound.model;
import jakarta.persistence.*;import java.time.LocalDateTime;
@Entity @Table(name="users") public class User {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @Column(nullable=false,length=80) public String name;
 @Column(nullable=false,unique=true,length=180) public String email;
 @Column(nullable=false) public String passwordHash;
 @Column(nullable=false,length=10) public String role="user";
 public LocalDateTime createdAt=LocalDateTime.now();
 public User(){} public User(String n,String e,String p){name=n;email=e.toLowerCase();passwordHash=p;}
}
