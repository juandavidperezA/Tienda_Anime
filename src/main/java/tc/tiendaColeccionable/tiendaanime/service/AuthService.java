package tc.tiendaColeccionable.tiendaanime.service;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;
import tc.tiendaColeccionable.tiendaanime.dto.LoginRequest;
import tc.tiendaColeccionable.tiendaanime.dto.RegistroRequest;
import tc.tiendaColeccionable.tiendaanime.dto.TokenResponse;
import tc.tiendaColeccionable.tiendaanime.dto.UsuarioResponse;
import tc.tiendaColeccionable.tiendaanime.entity.Usuarios;
import tc.tiendaColeccionable.tiendaanime.repository.UsuariosRepository;

import java.util.Locale;

@Service
@Validated
@Transactional(readOnly = true)
public class AuthService {

    private final UsuariosRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final String hashSimulado;

    public AuthService(UsuariosRepository usuarioRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.hashSimulado = passwordEncoder.encode("Clave-simulada-para-comprovar");
    }

    @Transactional
    public UsuarioResponse registrar(@Valid @NotNull RegistroRequest request){
        String email= request.email().strip().toLowerCase(Locale.ROOT);

        if(usuarioRepository.existsByEmail(email)){
            throw new IllegalArgumentException("Este correo ya esta registrado por favor dirigirse a la seccion de inicio de sesion.");
        }

        String passwordHash=passwordEncoder.encode(request.password());

        Usuarios user= new Usuarios(
                request.nombre().strip(),
                request.numeroIdentificacion().strip(),
                request.fechaNacimiento(),
                email,
                passwordHash
        );

        Usuarios guardar= usuarioRepository.save(user);

        return toResponse(guardar);
    }

    public TokenResponse login(@Valid @NotNull LoginRequest loginRequest){
        String email= loginRequest.email().strip().toLowerCase(Locale.ROOT);

        Usuarios user= usuarioRepository.findByEmail(email).orElse(null);

        String hash= user==null ? hashSimulado : user.getPasswordHash();

        boolean passwordCorrecta= passwordEncoder.matches(loginRequest.password(),hash);

        if(user==null || !passwordCorrecta){
           throw new BadCredentialsException("el correo o la contraseña estan incorrectas");
        }

        return jwtService.generar(user);
    }

    private UsuarioResponse toResponse(Usuarios usuarios){
        return new UsuarioResponse(
                usuarios.getId(),
                usuarios.getNombre(),
                usuarios.getEmail(),
                usuarios.getRol().name()
        );
    }
}
