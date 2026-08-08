package com.example.travelmate.ai;

import com.example.travelmate.dto.AgentResponse;
import com.example.travelmate.dto.BookingOption;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class TravelAIPlanner {

    @Value("${groq.api.key}")
    private String apiKey;

    private final ObjectMapper mapper = new ObjectMapper();
    private final RestTemplate restTemplate = new RestTemplate();

    private static final String GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

    // =========================================================================
    // 1. MAIN CHAT AGENT (Upgraded to Native Groq Tool Calling)
    // =========================================================================
    public AgentResponse processChat(List<Map<String, Object>> chatHistory) {
        try {
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", "llama-3.3-70b-versatile");

            // Build Messages
         
         // =========================================================================
         // 1. MAIN CHAT AGENT (Zero-Hesitation & Full Itinerary Rule)
         // =========================================================================
         // =========================================================================
         // 1. MAIN CHAT AGENT (Strict Tool Restraint & Itinerary Focus)
         // =========================================================================
         List<Map<String, String>> messages = new ArrayList<>();

         messages.add(Map.of(
                 "role", "system",
                 "content",
                 "You are Happy, an expert travel concierge. Your GOAL is to provide the complete trip plan AT ONCE in a single comprehensive message.\n\n" +
                 "RULE 1: NO 20-QUESTIONS. NEVER ask follow-up questions. If they do not provide a budget or days, assume a 3-day trip with a moderate budget and GENERATE THE FULL PLAN IMMEDIATELY.\n\n" +
                 "RULE 2: THE MASTER ITINERARY (TEXT ONLY). When asked to 'plan a trip' or create an itinerary, you MUST output a complete day-by-day itinerary in TEXT format. You MUST break down estimated costs for accommodation, food, local transport, and activities, showing the total estimated cost. DO NOT CALL ANY TOOLS FOR THIS.\n\n" +
                 "RULE 3: OFF-TOPIC GUARDRAIL. If the user asks a question NOT related to travel, reply ONLY with: 'Sorry, I can help with travel and trip details only.'\n\n" +
                 "RULE 4: LIVE DATA TOOLS. ONLY call a tool if the user explicitly asks to 'book', 'show live prices', 'find live hotels', 'find flights', 'find trains', or 'find buses'. If the user just says 'Plan a trip', absolutely DO NOT call a tool. Just write the itinerary."
         ));

            for (Map<String, Object> msg : chatHistory) {
                if (msg.get("text") == null) continue;
                String role = String.valueOf(msg.get("isUser")).equals("true") ? "user" : "assistant";
                messages.add(Map.of("role", role, "content", msg.get("text").toString()));
            }
            requestBody.put("messages", messages);

            // Register Groq/OpenAI Format Tools
            requestBody.put("tools", List.of(
                createGroqTool("getHotels", "Fetch real hotel pricing for a city."),
                createGroqTool("getFlights", "Fetch flight schedules and prices for a city."),
                createGroqTool("getTrains", "Fetch train schedules for a city."),
                createGroqTool("getBuses", "Fetch Volvo and sleeper bus options for a city.")
            ));
            
            // Force the model to decide whether to chat or use a tool
            requestBody.put("tool_choice", "auto"); 

            // Make API Call
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Authorization", "Bearer " + apiKey);

            ResponseEntity<String> response = restTemplate.postForEntity(
                    GROQ_URL, new HttpEntity<>(requestBody, headers), String.class
            );

            JsonNode responseMessage = mapper.readTree(response.getBody())
                    .path("choices").get(0).path("message");

            // 🌟 NATIVE TOOL INTERCEPTOR 🌟
            if (responseMessage.has("tool_calls") && !responseMessage.path("tool_calls").isNull()) {
                JsonNode toolCall = responseMessage.path("tool_calls").get(0);
                String toolName = toolCall.path("function").path("name").asText();
                
                // Groq returns arguments as a stringified JSON, so we parse it
                String argsString = toolCall.path("function").path("arguments").asText();
                JsonNode arguments = mapper.readTree(argsString);
                String targetCity = arguments.path("city").asText();

                return fetchDataFromNode(toolName, targetCity);
            }

            // Normal text response
            String aiText = responseMessage.path("content").asText();
            return new AgentResponse(aiText, null);

        } catch (Exception e) {
            return handleChatError(e);
        }
    }

    // =========================================================================
    // 2. HELPER: Build Groq Tool Format
    // =========================================================================
    private Map<String, Object> createGroqTool(String name, String description) {
        return Map.of(
            "type", "function",
            "function", Map.of(
                "name", name,
                "description", description,
                "parameters", Map.of(
                    "type", "object",
                    "properties", Map.of(
                        "city", Map.of("type", "string", "description", "The destination city name")
                    ),
                    "required", List.of("city")
                )
            )
        );
    }

    // =========================================================================
    // 3. MCP BRIDGE (Unchanged)
    // =========================================================================
    private AgentResponse fetchDataFromNode(String toolName, String city) {
        try {
            String nodeUrl = "http://localhost:3005/mcp/execute";
            Map<String, Object> nodeReq = Map.of("tool", toolName, "arguments", Map.of("city", city));
            
            System.out.println("🚀 MCP CALL: " + toolName + " for " + city);
            JsonNode nodeRes = restTemplate.postForObject(nodeUrl, nodeReq, JsonNode.class);
            List<BookingOption> options = new ArrayList<>();

            if (nodeRes != null && nodeRes.has("result")) {
                for (JsonNode item : nodeRes.get("result")) {
                    options.add(new BookingOption(
                            item.get("type").asText(), item.get("title").asText(),
                            item.get("price").asText(), item.get("imageUrl").asText(),
                            item.get("bookingUrl").asText()
                    ));
                }
            }
            String introText = String.format("I found these live %s options for %s:", toolName.replace("get", "").toLowerCase(), city);
            return new AgentResponse(introText, options);

        } catch (Exception e) {
            return new AgentResponse("⚠️ Node.js MCP server is not running on port 3005.", null);
        }
    }

    // =========================================================================
    // 4 & 5. NLP & ITINERARY (Unchanged)
    // =========================================================================
    public AgentResponse processNaturalLanguage(String userPrompt) {
        try {
            Map<String, Object> requestBody = Map.of(
                "model", "llama-3.3-70b-versatile",
                "messages", List.of(Map.of("role", "user", "content", userPrompt))
            );
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Authorization", "Bearer " + apiKey);

            String rawJson = restTemplate.postForObject(GROQ_URL, new HttpEntity<>(requestBody, headers), String.class);
            String aiText = mapper.readTree(rawJson).path("choices").get(0).path("message").path("content").asText();
            
            return new AgentResponse(aiText, null);
        } catch (Exception e) {
            return handleChatError(e);
        }
    }

    public String generateItinerary(String city, int days, double budget) {
        String prompt = String.format("Plan a %d day trip to %s with budget ₹%.2f", days, city, budget);
        return processNaturalLanguage(prompt).getMessage();
    }

    private AgentResponse handleChatError(Exception e) {
        System.err.println("Groq Error: " + e.getMessage());
        return new AgentResponse("Oops! Something went wrong communicating with Llama 3.1.", null);
    }
}