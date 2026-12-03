package com.lostfound.repo;
import com.lostfound.model.LoginActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface LoginActivityRepository extends JpaRepository<LoginActivity,Long> {
 List<LoginActivity> findTop500ByOrderByLoginAtDesc();
}
