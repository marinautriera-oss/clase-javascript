/* 
Consumir una API

Consumir https://swapi.info/api/vehicles que traera la lista de vehiculos
Imprimir en pantalla un listado de nombres de los vehiculos, modelo y precio (Pueden mostrar mas cosas si quieren)
Imprimir en pantalla el cargando mientras se esten obteniendo los datos del servidor

*/
let estado_vehiculos = {
    vehiculos: null,
    cargando: false,
    error: null
}

const contenedor_principal = document.getElementById('contenedor-principal')

function renderVehiculos (){
    console.log(estado_vehiculos)
    if( estado_vehiculos.cargando){
        contenedor_principal.innerHTML = `<span>Cargando...</span>`
        return 
    }
    if(estado_vehiculos.error){
        contenedor_principal.innerHTML = `<span>Hubo un error al cargar la lista, prueba reintentar</span>`
        return
    }
    if(estado_vehiculos.vehiculos && estado_vehiculos.vehiculos.length === 0){
        contenedor_principal.innerHTML = `<span>No hay tareas</span>`
        return
    }
    if(!estado_vehiculos.vehiculos){
        return
    }
    let html = ''
    for(let vehiculos of estado_vehiculos){
        html = html + `
        <div>
            /* Consumir la API de SWAPI y mostrar vehículos en pantalla */

            let estadoVehiculos = {
                vehiculos: null,
                cargando: false,
                error: null
            };

            const contenedor = document.getElementById('contenedor-principal');

            function renderVehiculos() {
                if (!contenedor) return;
                if (estadoVehiculos.cargando) {
                    contenedor.innerHTML = `<span>Cargando...</span>`;
                    return;
                }
                if (estadoVehiculos.error) {
                    contenedor.innerHTML = `<span>Hubo un error al cargar la lista: ${estadoVehiculos.error}</span>`;
                    return;
                }
                if (estadoVehiculos.vehiculos && estadoVehiculos.vehiculos.length === 0) {
                    contenedor.innerHTML = `<span>No hay vehículos</span>`;
                    return;
                }
                if (!estadoVehiculos.vehiculos) {
                    contenedor.innerHTML = '';
                    return;
                }

                let html = '';
                for (const v of estadoVehiculos.vehiculos) {
                    html += `
                        <div class="vehiculo">
                            <h2>${v.name}</h2>
                            <div>Modelo: ${v.model}</div>
                            <div>Precio: ${v.cost_in_credits || 'N/A'}</div>
                        </div>
                    `;
                }

                contenedor.innerHTML = html;
            }

            function setEstado(nuevo) {
                estadoVehiculos = { ...estadoVehiculos, ...nuevo };
                renderVehiculos();
            }

            async function cargarVehiculos() {
                setEstado({ cargando: true, error: null });
                try {
                    const respuestaHTTP = await fetch('https://swapi.dev/api/vehicles/');
                    if (!respuestaHTTP.ok) throw new Error(`HTTP ${respuestaHTTP.status}`);
                    const data = await respuestaHTTP.json();
                    setEstado({ cargando: false, vehiculos: data.results });
                } catch (err) {
                    setEstado({ cargando: false, error: err.message || 'Desconocido' });
                }
            }

            // Inicializar
            renderVehiculos();
            cargarVehiculos();
