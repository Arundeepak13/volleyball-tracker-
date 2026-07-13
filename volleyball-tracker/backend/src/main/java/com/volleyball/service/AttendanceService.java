package com.volleyball.service;

import com.volleyball.model.Attendance;
import com.volleyball.model.Attendance.AttendanceStatus;
import com.volleyball.model.Player;
import com.volleyball.repository.AttendanceRepository;
import com.volleyball.repository.PlayerRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepo;
    private final PlayerRepository playerRepo;

    public AttendanceService(AttendanceRepository attendanceRepo, PlayerRepository playerRepo) {
        this.attendanceRepo = attendanceRepo;
        this.playerRepo = playerRepo;
    }

    public Attendance saveAttendance(Long playerId, LocalDate date, AttendanceStatus status) {
        Player player = playerRepo.findById(playerId)
                .orElseThrow(() -> new RuntimeException("Player not found: " + playerId));

        Attendance att = attendanceRepo.findByPlayerAndDate(player, date)
                .orElseGet(() -> {
                    Attendance a = new Attendance();
                    a.setPlayer(player);
                    a.setDate(date);
                    return a;
                });
        att.setStatus(status);
        return attendanceRepo.save(att);
    }

    public void saveBulk(List<Map<String, Object>> records) {
        for (Map<String, Object> rec : records) {
            Long playerId = Long.valueOf(rec.get("playerId").toString());
            LocalDate date = LocalDate.parse(rec.get("date").toString());
            AttendanceStatus status = AttendanceStatus.valueOf(rec.get("status").toString());
            saveAttendance(playerId, date, status);
        }
    }

    public List<Map<String, Object>> getByDate(LocalDate date) {
        return attendanceRepo.findByDate(date).stream().map(a -> {
            Map<String, Object> m = new HashMap<>();
            m.put("id", a.getId());
            m.put("playerId", a.getPlayer().getId());
            m.put("playerName", a.getPlayer().getName());
            m.put("date", a.getDate().toString());
            m.put("status", a.getStatus().name());
            return m;
        }).collect(Collectors.toList());
    }

    public List<Map<String, Object>> getMonthlyReport(int month, int year) {
        List<Player> players = playerRepo.findAll();
        List<Attendance> records = attendanceRepo.findByMonthAndYear(month, year);

        Map<Long, List<Attendance>> byPlayer = records.stream()
                .collect(Collectors.groupingBy(a -> a.getPlayer().getId()));

        return players.stream().map(p -> {
            List<Attendance> atts = byPlayer.getOrDefault(p.getId(), Collections.emptyList());
            long total   = atts.size();
            long present = atts.stream().filter(a -> a.getStatus() == AttendanceStatus.PRESENT).count();
            long absent  = atts.stream().filter(a -> a.getStatus() == AttendanceStatus.ABSENT).count();

            Map<String, Object> m = new LinkedHashMap<>();
            m.put("playerId", p.getId());
            m.put("playerName", p.getName());
            m.put("position", p.getPosition());
            m.put("totalDays", total);
            m.put("presentDays", present);
            m.put("absentDays", absent);
            m.put("punishment", getPunishment((int) absent));
            return m;
        }).collect(Collectors.toList());
    }

    private Map<String, Object> getPunishment(int absentDays) {
        if (absentDays <= 0) return null;
        Map<String, String[]> levels = buildPunishmentLevels();
        int key = Math.min(absentDays, 31);
        String[] p = levels.getOrDefault(String.valueOf(key), new String[]{"Custom Punishment", "🔥"});
        Map<String, Object> result = new HashMap<>();
        result.put("days", absentDays);
        result.put("label", p[0]);
        result.put("icon", p[1]);
        return result;
    }

    private Map<String, String[]> buildPunishmentLevels() {
        Map<String, String[]> m = new LinkedHashMap<>();
        m.put("1",  new String[]{"Dive", "🏐"});
        m.put("2",  new String[]{"Duck Walk", "🦆"});
        m.put("3",  new String[]{"Sit-Up (20x)", "💪"});
        m.put("4",  new String[]{"Push-Up (20x)", "🔥"});
        m.put("5",  new String[]{"Squat (20x)", "🏋"});
        m.put("6",  new String[]{"Burpee (10x)", "⚡"});
        m.put("7",  new String[]{"1 Round Ground", "🏃"});
        m.put("8",  new String[]{"1.5 Round Ground", "🏃"});
        m.put("9",  new String[]{"2 Rounds Ground", "🏃"});
        m.put("10", new String[]{"2 Rounds + Dive", "😰"});
        m.put("11", new String[]{"3 Rounds Ground", "😓"});
        m.put("12", new String[]{"3 Rounds + Duck Walk", "😬"});
        m.put("13", new String[]{"3 Rounds + Sit-Up", "😤"});
        m.put("14", new String[]{"4 Rounds Ground", "😩"});
        m.put("15", new String[]{"4 Rounds + Push-Up", "😵"});
        m.put("16", new String[]{"5 Rounds Ground", "😭"});
        m.put("17", new String[]{"5 Rounds + Squat", "🥵"});
        m.put("18", new String[]{"6 Rounds Ground", "💀"});
        m.put("19", new String[]{"6 Rounds + Burpee", "☠"});
        m.put("20", new String[]{"7 Rounds Ground", "🆘"});
        m.put("21", new String[]{"7 Rounds + Dive", "😱"});
        m.put("22", new String[]{"8 Rounds Ground", "🔴"});
        m.put("23", new String[]{"8 Rounds + Duck Walk", "🟠"});
        m.put("24", new String[]{"9 Rounds Ground", "🟡"});
        m.put("25", new String[]{"9 Rounds + Sit-Up", "💥"});
        m.put("26", new String[]{"10 Rounds Ground", "🔥🔥"});
        m.put("27", new String[]{"10 Rounds + Push-Up", "💀💀"});
        m.put("28", new String[]{"Full Day Training", "⚠"});
        m.put("29", new String[]{"Full Day + Rounds", "🚨"});
        m.put("30", new String[]{"ULTIMATE PUNISHMENT", "👑"});
        m.put("31", new String[]{"LEGENDARY PUNISHMENT", "🏆"});
        return m;
    }
}