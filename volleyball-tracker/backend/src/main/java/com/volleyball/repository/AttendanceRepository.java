package com.volleyball.repository;

import com.volleyball.model.Attendance;
import com.volleyball.model.Player;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByDate(LocalDate date);

    Optional<Attendance> findByPlayerAndDate(Player player, LocalDate date);

    @Query("SELECT a FROM Attendance a WHERE MONTH(a.date) = :month AND YEAR(a.date) = :year")
    List<Attendance> findByMonthAndYear(@Param("month") int month, @Param("year") int year);
}
