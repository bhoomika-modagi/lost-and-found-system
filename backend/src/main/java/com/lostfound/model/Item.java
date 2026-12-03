package com.lostfound.model;
import jakarta.persistence.*;import java.time.*;
@Entity @Table(name="items") public class Item {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @ManyToOne(optional=false) public User reporter;
 @Column(nullable=false,length=10) public String itemType;
 @Column(nullable=false,length=100) public String name;
 @Column(nullable=false,length=80) public String category;
 @Column(nullable=false,length=1600) public String description;
 @Column(nullable=false) public LocalDate itemDate=LocalDate.now();
 @Column(nullable=false,length=160) public String location;
 @Column(length=500) public String characteristics="";
 public String imageFilename;
 @Column(nullable=false,length=20) public String status="Open";
 public LocalDateTime createdAt=LocalDateTime.now(),updatedAt=LocalDateTime.now();
 public Item(){}
}
