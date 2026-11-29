package tc.tiendaColeccionable.tiendaanime.dto;

import jakarta.validation.constraints.*;

import java.time.LocalDate;

public record RegistroRequest(

        @NotBlank
        @Size(max = 150)
        String nombre,

        @NotBlank
        @Size(max = 50)
        String numeroIdentificacion,

        @NotNull
        @Past
        LocalDate fechaNacimiento,

        @NotBlank
        @Size(max = 254)
        @Email
        String email,
        @NotBlank
        @Size(min = 12, max = 72)
        String password
) {
}
