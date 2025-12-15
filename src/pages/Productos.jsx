import { Link, useNavigate } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import { useAuthContext } from "../context/AuthContext";
import { useProducts } from "../context/ProductsContext";
import { useState, useEffect } from "react";

export default function Productos() {
  const { productos, cargando, error, convertirNumeroArgentino } = useProducts();
  const { agregarAlCarrito, formatearNumeroArgentino } = useCartContext();
  const { esAdmin } = useAuthContext();
  const navigate = useNavigate();

  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 6;

  const manejarEliminar = (producto) => {
    navigate("/eliminar-producto", { state: { producto } });
  };

  const manejarEditar = (producto) => {
    navigate("/formulario-producto", { state: { producto } });
  };

  // Aseguramos consistencia del precio ANTES de filtrar y paginar
  const productosNormalizados = productos.map((p) => ({
    ...p,
    precioNormalizado: convertirNumeroArgentino(p.precio), // ← Ya no falla
  }));

  const productosFiltrados = productosNormalizados.filter(
    (producto) =>
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (producto.categoria &&
        producto.categoria.toLowerCase().includes(busqueda.toLowerCase()))
  );

  const indiceUltimoProducto = paginaActual * productosPorPagina;
  const indicePrimerProducto = indiceUltimoProducto - productosPorPagina;
  const productosActuales = productosFiltrados.slice(
    indicePrimerProducto,
    indiceUltimoProducto
  );

  const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);
  const cambiarPagina = (numeroPagina) => setPaginaActual(numeroPagina);

  const manejarBusqueda = (e) => {
    setBusqueda(e.target.value);
    setPaginaActual(1);
  };

  // SEO
  useEffect(() => {
    document.title = "Tienda online Dtodo Mates";

    const updateMetaTag = (name, content, attribute = "name") => {
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    updateMetaTag(
      "description",
      "Tienda de mates PREMIUM! Mates personalizados - Set materos. Envios a toda Argentina"
    );
    updateMetaTag(
      "keywords",
      "mates, comprar mates, equipos materos, bombillas, set matero, mates personalizados, yerba"
    );
    updateMetaTag("robots", "index, follow");

    updateMetaTag("og:title", "Tienda online Dtodo mates", "property");
    updateMetaTag(
      "og:description",
      "Explora nuestro catalogo de mates. Encuentra mates, personalizados y set materos.",
      "property"
    );
    updateMetaTag("og:type", "website", "property");
    updateMetaTag("og:image", window.location.origin + "/logo.jpg", "property");
    updateMetaTag("og:url", window.location.origin + "/productos", "property");

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin + "/productos";
  }, []);

  if (cargando) return <p className="text-center mt-5">Cargando productos...</p>;
  if (error) return <p className="text-center mt-5">{error}</p>;

  return (
    <>
      <header className="container mt-4">
        <h2 className="display-5 fw-bold">Dtodo Mates | Tienda</h2>
        <p className="lead text-muted">
          Filtra por nombre o categoría para encontrar el articulo que buscas.
        </p>
      </header>

      <div className="container mt-4">

        {/* BUSCADOR */}
        <div className="row mb-4">
          <div className="col-12 col-md-6">
            <label className="form-label fw-bold">Buscar productos</label>
            <input
              type="text"
              placeholder="Buscar por nombre o categoría..."
              className="form-control"
              value={busqueda}
              onChange={manejarBusqueda}
            />
            {busqueda && (
              <small className="text-muted">
                Mostrando {productosFiltrados.length} de {productos.length} productos
              </small>
            )}
          </div>
        </div>

        {/* GRID */}
        <div className="row">
          {productosActuales.map((producto) => (
            <div key={producto.id} className="col-12 col-md-6 col-lg-4 mb-4 d-flex">
              <div className="card flex-fill d-flex flex-column bg-transparent">

                {/* Contenedor Imagen Fija */}
                <div
                  style={{
                    width: "100%",
                    height: "250px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "5px",
                  }}
                >
                    
                  {producto.avatar && (
                    <img
                      src={producto.avatar}
                      alt={producto.nombre}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                      }}
                    />
                  )}
                </div>

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{producto.nombre}</h5>
                  <p className="card-text flex-grow-1">{producto.descripcion}</p>

                  {/*  PRECIO SIEMPRE CORRECTO */}
                  <p className="card-text fw-bold text-primary">
                    ${formatearNumeroArgentino(producto.precioNormalizado)}
                  </p>

                  <div className="mt-auto">
                    <div className="d-grid gap-2">
                      <Link
                        to={`/productos/${producto.id}`}
                        state={{ producto }}
                        className="btn btn-outline-primary btn-sm"
                      >
                        Ver detalles
                      </Link>

                      <button
                        onClick={() => agregarAlCarrito(producto)}
                        className="btn btn-sm"
                        style={{ backgroundColor: "#556B2F", color: "white" }}
                      >
                        Agregar al carrito
                      </button>
                    </div>

                    {esAdmin && (
                      <div className="mt-3 pt-3 border-top">
                        <div className="d-flex gap-2">
                          <button
                            onClick={() => manejarEditar(producto)}
                            className="btn btn-light btn-sm flex-fill"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => manejarEliminar(producto)}
                            className="btn btn-light btn-sm flex-fill"
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINACIÓN */}
        {productosFiltrados.length > productosPorPagina && (
          <div className="d-flex justify-content-center my-4">
            {Array.from({ length: totalPaginas }, (_, index) => (
              <button
                key={index + 1}
                className={`btn mx-1 ${
                  paginaActual === index + 1 ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => cambiarPagina(index + 1)}
              >
                {index + 1}
              </button>
            ))}
          </div>
        )}

        {/* INFO DE PAGINACIÓN */}
        {productosFiltrados.length > 0 && (
          <div className="text-center text-muted mt-2">
            <small>
              Mostrando {productosActuales.length} productos (página {paginaActual} de{" "}
              {totalPaginas})
            </small>
          </div>
        )}
      </div>
    </>
  );
}
