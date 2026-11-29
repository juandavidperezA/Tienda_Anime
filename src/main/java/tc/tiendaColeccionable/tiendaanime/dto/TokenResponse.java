package tc.tiendaColeccionable.tiendaanime.dto;

public record TokenResponse(
        String accessToken,
        String tokenType,
        long expiresIn
) {
}
