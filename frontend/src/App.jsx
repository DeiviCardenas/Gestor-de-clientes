import { useState, useEffect } from 'react';
import axios from 'axios';

// --- CONFIGURACIÓN ---
const API_URL = 'http://localhost:3000/api/clientes';

function App() {
  // --- ESTADOS ---
  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState({ nombre: '', documento: '', correo: '', estado: 'ACTIVO' });
  const [modoEdicion, setModoEdicion] = useState(false);
  const [idEditar, setIdEditar] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  
  // ESTADOS DE BÚSQUEDA Y FILTRO
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('TODOS'); // <--- NUEVO ESTADO

  // --- EFECTOS ---
  useEffect(() => { cargarClientes(); }, []);

  // --- FUNCIONES ---
  const cargarClientes = async () => {
    try {
      const res = await axios.get(API_URL);
      setClientes(res.data);
    } catch (error) { console.error("Error de conexión"); }
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);
    try {
      if (modoEdicion) {
        await axios.put(`${API_URL}/${idEditar}`, form);
        mostrarAlerta('success', 'Cliente actualizado correctamente');
      } else {
        await axios.post(API_URL, form);
        mostrarAlerta('success', 'Cliente registrado exitosamente');
      }
      limpiarFormulario();
      cargarClientes();
    } catch (error) {
      mostrarAlerta('danger', error.response?.data?.message || 'Ocurrió un error');
    }
  };

  const eliminarCliente = async (id) => {
    if (confirm('¿Confirma que desea eliminar este registro de forma permanente?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        mostrarAlerta('dark', 'Registro eliminado');
        cargarClientes();
      } catch (error) { alert('No se pudo eliminar'); }
    }
  };

  const prepararEdicion = (cliente) => {
    setModoEdicion(true);
    setIdEditar(cliente.id);
    setForm(cliente);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const limpiarFormulario = () => {
    setForm({ nombre: '', documento: '', correo: '', estado: 'ACTIVO' });
    setModoEdicion(false);
    setIdEditar(null);
  };

  const mostrarAlerta = (tipo, texto) => {
    setMensaje({ tipo, txt: texto });
    setTimeout(() => setMensaje(null), 4000);
  };

  // --- LOGICA DE FILTRADO AVANZADO (TEXTO + ESTADO) ---
  const clientesFiltrados = clientes.filter(c => {
    // 1. Filtro por Texto (Nombre o Documento)
    const coincideTexto = c.nombre.toLowerCase().includes(busqueda.toLowerCase()) || 
                          c.documento.includes(busqueda);
    
    // 2. Filtro por Estado (Nuevo)
    const coincideEstado = filtroEstado === 'TODOS' || c.estado === filtroEstado;

    // Tienen que cumplirse AMBAS condiciones
    return coincideTexto && coincideEstado;
  });

  return (
    <>
      {/* Estilos para forzar pantalla completa */}
      <style>{`
        :root { max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
        body { display: block !important; place-items: unset !important; min-width: 100% !important; margin: 0 !important; }
        #root { max-width: 100% !important; width: 100% !important; margin: 0 !important; text-align: left !important; }
      `}</style>

      <div className="min-vh-100 bg-light" style={{ fontFamily: "'Segoe UI', Roboto, sans-serif", width: '100%' }}>
        
        {/* NAVBAR */}
        <nav className="navbar navbar-dark bg-dark shadow-sm py-3 px-3">
          <div className="container-fluid">
            <div className="d-flex align-items-center">
              <span className="fs-4 me-2"></span>
              <div>
                <h5 className="mb-0 text-white fw-bold">Gestion de clientes</h5>
              </div>
            </div>
          </div>
        </nav>

        {/* CONTENIDO PRINCIPAL */}
        <div className="container-fluid px-4 py-4">
          
          {mensaje && (
            <div className={`alert alert-${mensaje.tipo} shadow border-0 rounded-3 text-center fw-bold mb-4 w-50 mx-auto`}>
              {mensaje.txt}
            </div>
          )}

          <div className="row g-4">
            
            {/* COLUMNA IZQUIERDA: FORMULARIO */}
            <div className="col-12 col-lg-4 col-xl-3">
              <div className={`card border-0 shadow-lg rounded-4 sticky-top overflow-hidden`} style={{ top: '20px', zIndex: 10 }}>
                
                <div className={`p-4 ${modoEdicion ? 'bg-warning bg-opacity-10' : 'bg-primary bg-opacity-10'}`}>
                  <h5 className={`fw-bold mb-0 ${modoEdicion ? 'text-warning-emphasis' : 'text-primary'}`}>
                    {modoEdicion ? '✏️ EDITAR' : 'NUEVO'}
                  </h5>
                  <small className="text-muted">
                    {modoEdicion ? 'Modificando datos...' : 'Complete el formulario'}
                  </small>
                </div>

                <div className="card-body p-4 bg-white">
                  <form onSubmit={manejarSubmit}>
                    
                    <div className="mb-3">
                      <label className="form-label small fw-bold text-uppercase text-muted">Nombre</label>
                      <input 
                        className="form-control bg-light border-0" 
                        value={form.nombre} 
                        onChange={e => setForm({...form, nombre:e.target.value})} 
                        required minLength="3" 
                        placeholder="Ej. Ana García" 
                      />
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-bold text-uppercase text-muted">Documento</label>
                        <input 
                          type="number" 
                          className={`form-control bg-light border-0 ${modoEdicion ? 'text-muted' : ''}`}
                          value={form.documento} 
                          onChange={e => setForm({...form, documento:e.target.value})} 
                          required minLength="6" 
                          placeholder="123..." 
                          disabled={modoEdicion} 
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label small fw-bold text-uppercase text-muted">Estado</label>
                        <select 
                          className="form-select bg-light border-0 fw-bold" 
                          value={form.estado} 
                          onChange={e => setForm({...form, estado:e.target.value})}
                        >
                          <option value="ACTIVO">ACTIVO</option>
                          <option value="INACTIVO">INACTIVO</option>
                        </select>
                    </div>

                    <div className="mb-4">
                      <label className="form-label small fw-bold text-uppercase text-muted">Correo</label>
                      <input 
                        type="email" 
                        className="form-control bg-light border-0" 
                        value={form.correo} 
                        onChange={e => setForm({...form, correo:e.target.value})} 
                        required 
                        placeholder="mail@ejemplo.com" 
                      />
                    </div>

                    <div className="d-grid gap-2">
                      <button type="submit" className={`btn fw-bold shadow-sm ${modoEdicion ? 'btn-warning text-dark' : 'btn-dark'}`}>
                        {modoEdicion ? 'GUARDAR' : 'REGISTRAR'}
                      </button>
                      {modoEdicion && (
                        <button type="button" className="btn btn-light text-muted fw-bold" onClick={limpiarFormulario}>
                          CANCELAR
                        </button>
                      )}
                    </div>

                  </form>
                </div>
              </div>
            </div>

            {/* COLUMNA DERECHA: TABLA */}
            <div className="col-12 col-lg-8 col-xl-9">
              
              <div className="d-flex justify-content-between align-items-end mb-3">
                <div>
                  <h3 className="fw-bold mb-0 text-dark">Directorio</h3>
                  <p className="text-muted mb-0">Base de datos general</p>
                </div>
                <div className="text-end">
                  <span className="fs-3 fw-bold text-primary">{clientesFiltrados.length}</span>
                  <span className="ms-2 text-muted small text-uppercase fw-bold">Registros</span>
                </div>
              </div>

              <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
                
                {/* --- BARRA DE BÚSQUEDA Y FILTRO --- */}
                <div className="p-3 bg-light border-bottom">
                  <div className="row g-2">
                    {/* Input de búsqueda por texto */}
                    <div className="col-md-8">
                      <div className="input-group">
                        <span className="input-group-text bg-white border-0 text-muted" ></span>
                        <input 
                          className="form-control border-0 bg-white shadow-none" 
                          placeholder="Buscar por nombre, cédula..." 
                          value={busqueda} 
                          onChange={e => setBusqueda(e.target.value)} 
                        />
                      </div>
                    </div>
                    {/* Dropdown de filtro por estado */}
                    <div className="col-md-4">
                      <select 
                        className="form-select border-0 bg-white shadow-none text-muted fw-bold" 
                        value={filtroEstado}
                        onChange={e => setFiltroEstado(e.target.value)}
                      >
                        <option value="TODOS">Mostrar Todos</option>
                        <option value="ACTIVO">Solo Activos</option>
                        <option value="INACTIVO">Solo Inactivos</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0 w-100">
                    <thead className="bg-light text-secondary">
                      <tr>
                        <th className="py-3 ps-4 text-uppercase small fw-bold border-0" style={{width: '30%'}}>Cliente</th>
                        <th className="py-3 text-uppercase small fw-bold border-0" style={{width: '30%'}}>Contacto</th>
                        <th className="py-3 text-center text-uppercase small fw-bold border-0" style={{width: '20%'}}>Estado</th>
                        <th className="py-3 pe-4 text-end text-uppercase small fw-bold border-0" style={{width: '20%'}}>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clientesFiltrados.length > 0 ? (
                        clientesFiltrados.map(c => (
                          <tr key={c.id} style={{cursor: 'pointer'}}>
                            <td className="ps-4">
                              <div className="fw-bold text-dark fs-6">{c.nombre}</div>
                              <div className="badge bg-light text-secondary border rounded-pill fw-normal mt-1">CC: {c.documento}</div>
                            </td>
                            <td className="text-muted">
                              {c.correo}
                            </td>
                            <td className="text-center">
                              {c.estado === 'ACTIVO' ? (
                                <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2">ACTIVO</span>
                              ) : (
                                <span className="badge bg-secondary bg-opacity-10 text-secondary rounded-pill px-3 py-2">INACTIVO</span>
                              )}
                            </td>
                            <td className="pe-4 text-end">
                              <button 
                                className="btn btn-light btn-sm rounded-circle me-2 shadow-sm text-primary" 
                                style={{width:'36px', height:'36px'}} 
                                onClick={() => prepararEdicion(c)}
                              >
                                ✏️
                              </button>
                              <button 
                                className="btn btn-light btn-sm rounded-circle shadow-sm text-danger" 
                                style={{width:'36px', height:'36px'}} 
                                onClick={() => eliminarCliente(c.id)}
                              >
                                🗑️
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center py-5">
                            <p className="text-muted fw-bold mt-2">No se encontraron resultados</p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;