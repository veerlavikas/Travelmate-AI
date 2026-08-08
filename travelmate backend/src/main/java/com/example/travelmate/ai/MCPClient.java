package com.example.travelmate.ai;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import java.util.Map;

// --- MCPClient.java ---
@Component
public class MCPClient {
    private final RestTemplate restTemplate = new RestTemplate();
    
    @Value("${mcp.server.url:http://localhost:3000/mcp/execute}")
    private String mcpUrl;

    public Map<String, Object> executeTool(String toolName, Map<String, Object> args) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        Map<String, Object> payload = Map.of("tool", toolName, "arguments", args);
        
        try {
            return restTemplate.postForObject(mcpUrl, new HttpEntity<>(payload, headers), Map.class);
        } catch (Exception e) {
            return Map.of("error", "MCP execution failed: " + e.getMessage());
        }
    }
}