package com.volleyball.controller;

import com.volleyball.service.AttendanceService;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @GetMapping("/date/{date}")
    public List<Map<String, Object>> getByDate(@PathVariable String date) {
        return attendanceService.getByDate(LocalDate.parse(date));
    }

    @PostMapping("/bulk")
    public void saveBulk(@RequestBody List<Map<String, Object>> records) {
        attendanceService.saveBulk(records);
    }

    @GetMapping("/report")
    public List<Map<String, Object>> getReport(
            @RequestParam int month,
            @RequestParam int year) {
        return attendanceService.getMonthlyReport(month, year);
    }
}