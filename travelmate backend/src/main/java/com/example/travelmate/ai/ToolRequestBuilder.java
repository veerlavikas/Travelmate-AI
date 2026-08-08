package com.example.travelmate.ai;
import java.util.Map;

public class ToolRequestBuilder {
    public static Map<String, Object> buildHotelQuery(String city) {
        return Map.of("city", city);
    }
    public static Map<String, Object> buildBudgetQuery(String city, int days) {
        return Map.of("city", city, "days", days);
    }
}