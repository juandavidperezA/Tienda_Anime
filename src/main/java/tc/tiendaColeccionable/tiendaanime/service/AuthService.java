package tc.tiendaColeccionable.tiendaanime.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;
import tc.tiendaColeccionable.tiendaanime.repository.UsuariosRepository;

@Service
@Validated
@Transactional(readOnly = true)
public class AuthService {

    private final UsuariosRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final String hashSimulado;

    public AuthService(UsuariosRepository usuarioRepository, PasswordEncoder passwordEncoder, JwtService jwtService, String hashSimulado) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.hashSimulado = hashSimulado;
    }
}
