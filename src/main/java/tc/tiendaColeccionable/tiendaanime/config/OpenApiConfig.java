package tc.tiendaColeccionable.tiendaanime.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
        info = @Info(
                title = "API Tienda Anime",
                version = "1.0.0",
                description = """
                                API REST para la gestión de una tienda de coleccionables anime.
                                Permite administrar productos, categorías, usuarios y pedidos.
                                Los pedidos calculan sus importes y descuentos en el servidor.
                                Implementa autenticación mediante JWT y autorización basada en roles.
                        """

        ),
        security = @SecurityRequirement(name = "bearerAuth")
)
@SecurityScheme(
        name = "bearerAuth",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer",
        bearerFormat = "JWT"
)
public class OpenApiConfig {

}
