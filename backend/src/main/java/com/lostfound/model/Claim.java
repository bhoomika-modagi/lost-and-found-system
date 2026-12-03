package com.lostfound.model;
import jakarta.persistence.*;import java.time.LocalDateTime;
@Entity @Table(name="claims",uniqueConstraints=@UniqueConstraint(columnNames={"item_id","claimant_id"})) public class Claim {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @ManyToOne(optional=false) public Item item;
 @ManyToOne(optional=false) public User claimant;
 @Column(nullable=false,length=1000) public String reason;
 @Column(nullable=false,length=160) public String contact;
 @Column(nullable=false,length=20) public String status="Pending";
 @Column(length=500) public String adminNote="";
 public LocalDateTime createdAt=LocalDateTime.now(),updatedAt=LocalDateTime.now(); public Claim(){}
}
