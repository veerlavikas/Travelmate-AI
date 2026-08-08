package com.example.travelmate.util;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.function.Function;

@Component
public class JWTUtil {
    
    // Using a long enough secret for HS256 algorithm
    private final String SECRET = "YourSuperSecretKeyForTravelMateAppWhichMustBeVeryLongAndSecure123!";
    private final SecretKey key = Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8));

        // 1. Generate Token (0.11.5 Syntax)
        public String generateToken(String email) {
            return Jwts.builder()
                    .setSubject(email) // In 0.11.5, it is setSubject, not subject
                    .setIssuedAt(new Date())
                    .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60 * 10))
                    .signWith(key, SignatureAlgorithm.HS256) // Requires Algorithm parameter
                    .compact();
        }

        // 2. Extract All Claims (0.11.5 Syntax)
        private Claims extractAllClaims(String token) {
            return Jwts.parserBuilder() // In 0.11.5, use parserBuilder()
                    .setSigningKey(key) // Use setSigningKey, not verifyWith
                    .build()
                    .parseClaimsJws(token) // Use parseClaimsJws, not parseSignedClaims
                    .getBody(); // Use getBody, not getPayload
        }

        // ... (rest of the helper methods remain the same) ...

    // 2. Extract Email (Subject) from Token
    public String extractEmail(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    // 3. Validate Token
    public boolean validateToken(String token, String userEmail) {
        final String extractedEmail = extractEmail(token);
        return (extractedEmail.equals(userEmail) && !isTokenExpired(token));
    }

    // 4. Check if Token is Expired
    private boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    // 5. Extract Expiration Date
    private Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    // 6. Generic Method to Extract a Specific Claim
    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

}