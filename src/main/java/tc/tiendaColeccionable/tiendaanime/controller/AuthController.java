package tc.tiendaColeccionable.tiendaanime.controller;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirements;
import tc.tiendaColeccionable.tiendaanime.dto.LoginRequest;
import tc.tiendaColeccionable.tiendaanime.dto.RegistroRequest;
import tc.tiendaColeccionable.tiendaanime.dto.TokenResponse;
import tc.tiendaColeccionable.tiendaanime.dto.UsuarioResponse;
import tc.tiendaColeccionable.tiendaanime.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Autenticacion")
public class AuthController {
    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping("/registrarse")
    @Operation(summary = "Registrar un usuario")
    @SecurityRequirements
    @ApiResponse(responseCode = "201", description = "Usuario creado")
    public ResponseEntity<UsuarioResponse> registrarse(@Valid @RequestBody RegistroRequest request){
        UsuarioResponse user= service.registrar(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }

    @PostMapping("/login")
    @Operation(summary = "Iniciar sesion")
    @SecurityRequirements
    @ApiResponse(responseCode = "200", description = "Autenticacion exitosa")
    public ResponseEntity<TokenResponse> login(@Valid @RequestBody LoginRequest request){
        TokenResponse response= service.login(request);

        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(response);
    }
}
