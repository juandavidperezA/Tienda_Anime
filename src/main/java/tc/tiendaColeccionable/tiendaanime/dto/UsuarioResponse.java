package tc.tiendaColeccionable.tiendaanime.dto;

public record UsuarioResponse(
        Long id,
        String nombre,
        String email,
        String rol
) {
}
