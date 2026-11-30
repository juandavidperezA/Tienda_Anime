package tc.tiendaColeccionable.tiendaanime.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import tc.tiendaColeccionable.tiendaanime.dto.ProductoResponse;
import tc.tiendaColeccionable.tiendaanime.dto.ProductosRequest;
import tc.tiendaColeccionable.tiendaanime.service.ProductosService;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
@Tag(name = "Productos", description = "Creacion y consulta de productos")
public class ProductosController {
    private final ProductosService productosService;

    public ProductosController(ProductosService productosService) {
        this.productosService = productosService;
    }

    @PostMapping
    @Operation(summary = "Crear productos")
    @ApiResponse(responseCode = "201", description = "Producto creado")
    public ResponseEntity<ProductoResponse> crear(@Valid @RequestBody ProductosRequest request){
        ProductoResponse resultado= productosService.crear(request);

        URI ubicacion = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(resultado.id()).toUri();

        return ResponseEntity.created(ubicacion).body(resultado);
    }

    @GetMapping
    @Operation(summary = "Listar productos")
    public ResponseEntity<List<ProductoResponse>> listar(){return ResponseEntity.ok(productosService.listar());}

    @GetMapping("/{id}")
    @Operation(summary = "Buscar producto por el id")
    public ResponseEntity<ProductoResponse> buscarPorId(@PathVariable @Positive Long id){
        return productosService.buscarPorId(id).map(ResponseEntity::ok).orElseGet(()->ResponseEntity.notFound().build());
    }

    @GetMapping("/categoria/{categoriaid}")
    @Operation(summary = "Buscar producto por categoria ID")
    public ResponseEntity<List<ProductoResponse>> buscarPorCategoria(@Positive @PathVariable("categoriaid") Long categoriaId){
        return ResponseEntity.ok(productosService.buscarPorCategoria(categoriaId));
    }

    @GetMapping("/nombre/{nombreProducto}")
    @Operation(summary = "Buscar producto por su nombre")
    public ResponseEntity<List<ProductoResponse>> buscarPorNombre(@NotBlank @PathVariable("nombreProducto") String nombreProducto){
        return ResponseEntity.ok(productosService.buscarPorNombre(nombreProducto));
    }
}
