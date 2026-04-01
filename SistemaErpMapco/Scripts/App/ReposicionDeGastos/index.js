$(document).ready(function () {
    
    CargarDatosRepo();

    $("#TablaGastos thead th").on("click", function () {
        Helpers.sortTable($(this));
    });

    $("#TablaGastos tbody").on("click", "tr", Helpers.setActiveTr);
    
});
var pagina = 1;
var tamanio = 50;
function CargarDatosRepo(pagina) {
    $.ajax({
        url: '/ReposicionDeGastos/ObtenerGastos',
        method: 'GET',
        data: { pagina: pagina, tamanio: tamanio },
        success: function (data) {
            console.log(data)
            renderTablaRepo(data.datos);
            renderPagination(data);
        },
        error: function (err) {
            console.error(err);
        }
    });
}

function renderPagination(data) {
    let contenedor = $("#PaginacionGastos");
    contenedor.empty();

    //Boton Prev
    contenedor.append(`
        <li class="page-item ${data.pagina === 1 ? 'disabled' : ''}">
            <a class="page-link" href="javascript:void(0)" onclick="cambiarPagina(${data.paginaes - 1})">Anterior</a>
        </li>
    `);

    let inicio = Math.max(1, data.pagina - 2);
    let final = Math.min(data.totalPagins, data.pagina + 2);
    for (let i = inicio; i <= final; i++) {
        contenedor.append(`
            <li class="page-item ${i === data.pagina ? 'active' : ''}">
               <a class="page-link" href="javascript:void(0)" onclick="cambiarPagina(${i})">${i}</a>
            </li>
        `);
    }
    //botonSiguiente
    contenedor.append(`
        <li class="page-item ${data.pagina === data.totalPagins ? 'disabled' : ''}">
            <a class="page-link" href="javascript:void(0)" onclick="cambiarPagina(${data.paginaes + 1})">Siguiente</a>
        </li>
    `);
    $("#InfoPaginacion").text(
        `Página ${data.paginaes} de ${data.totalPagins} — ${data.totalRegistro} registros totales`
    );
}
function cambiarPagina(paginacambiada) {
    pagina = paginacambiada;
    CargarDatosRepo(pagina);
}
function renderTablaRepo(data) {
    let tbody = $("#TablaGastos tbody");
    tbody.empty();

    data.forEach(g => {
        tbody.append(`
            <tr>
                <td>${g.Sucursal || ''}</td>
                <td>${g.Lote || ''}</td>
                <td>${g.TipoLote || ''}</td>
                <td>${g.StatusLote || ''}</td>
                <td>${g.FechaLote ? new Date(g.FechaLote).toLocaleDateString() : ''}</td>
                <td>${g.NumeroCheque || ''}</td>
                <td>${g.PolizaEstatus || ''}</td>
                <td>${g.Proveedor || ''}</td>
                <td>${g.TotalLote ? '$' + parseFloat(g.TotalLote).toLocaleString('es-MX', { minimumFractionDigits: 2 }) : '$0.00'}</td>
                <td>${g.IdConsolidado || ''}</td>
                <td>${g.ResponsableSucursal || ''}</td>
            </tr>
        `);
    });
}


//Deseleccionar filas de la tabla al hacer clic fuera de ella
$("#tablaResultados").on("click", "tr", function () {
    $("#tablaResultados tr").removeClass("selected");
    $(this).addClass("selected");
});
$(document).on("click", "#tablaProveedores tr", function () {
    $("#tablaProveedores tr").removeClass("fila-seleccionada");
    $(this).addClass("fila-seleccionada");
})

$(document).on("click", "#tablaSucursales tr", function () {
    $("#tablaSucursales tr").removeClass("fila-seleccionada");
    $(this).addClass("fila-seleccionada");
});

