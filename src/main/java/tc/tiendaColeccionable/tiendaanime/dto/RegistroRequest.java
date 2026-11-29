package tc.tiendaColeccionable.tiendaanime.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegistroRequest(

        @NotBlank
        @Size(max = 150)
        String nombre,
        @NotBlank
        @Size
        @Email
        String email,
        @NotBlank
        @Size(min = 12, max = 72)
        String password
) {
}
