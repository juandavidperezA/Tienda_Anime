package tc.tiendaColeccionable.tiendaanime.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
public class CorsConfig {

    @Bean
    public UrlBasedCorsConfigurationSource corsConfigurationSource(@Value("${app.cors.allowed-origins}") String allowedOrigins){
        CorsConfiguration configuracion= new CorsConfiguration();

     configuracion.setAllowedOrigins(Arrays.stream(allowedOrigins.split(",")).map(String::trim).filter(origin->!origin.isEmpty()).toList());

        configuracion.setAllowedHeaders(List.of("Authorization","Content-Type","Accept"));
        configuracion.setAllowedMethods(List.of("GET","POST"));
        configuracion.setExposedHeaders(List.of("Location", "WWW-Authenticate"));
        configuracion.setAllowCredentials(false);
        configuracion.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source= new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
                "/**",configuracion
        );

        return source;
    }
}
