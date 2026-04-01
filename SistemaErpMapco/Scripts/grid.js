var table = $('#grid').DataTable({
    scrollY: '300px',
    colReorder: true,
    select: true,
    responsive: true,
    lengthChange: false,
    pagingType: "simple_numbers",
    lengthMenu: [[10, 25, 50, -1], [10, 25, 50, "Todos"]],
    dom: 'Bfrtip',
    buttons: [
        {
            extend: 'colvis',
            text: '<span class="fa fa-columns" style="color:#00c0ef"></span> Columnas',

        },
        {
            extend: 'excel',
            text: '<span class="fa fa-file-excel-o" style="color:#00a65a"></span> Excel',
            title: 'Catálogo',
            exportOptions: {
                columns: ':visible'
            }

        },
        {
            extend: 'pdf',
            text: '<span class="fa fa-file-pdf-o" style="color:#dd4b39"></span> PDF',
            title: 'Catálogo',
            download: 'open',
            exportOptions: {
                columns: ':visible'
            }
        },
        {
            extend: 'print',
            title: 'Catálogo',
            text: '<span class="fa fa-print" style="color:#3c8dbc"></span> Imprimir',
            exportOptions: {
                columns: ':visible'
            }
        }
    ],
    language: {
        decimal: "",
        emptyTable: "No hay datos disponibles",
        info: "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
        infoEmpty: "Mostrando registros del 0 al 0 de un total de 0 registros",
        infoFiltered: "(filtrado de un total de _MAX_ registros)",
        infoPostFix: "",
        thousands: ",",
        lengthMenu: "Mostrar _MENU_ registros",
        loadingRecords: "Cargando...",
        processing: "Procesando...",
        search: "Buscar:",
        zeroRecords: "No se encontró ningun registro",
        paginate: {
            first: "Primero",
            last: "Último",
            next: "Siguiente",
            previous: "Anterior"
        },
        aria: {
            sortAscending: ": activar para ordenar la columna de forma ascendente",
            sortDescending: ": activar para ordenar la columna de forma descendente"
        },
        buttons: {
            copyTitle: 'Se han copiado los elementos',
        },
        select: {
            rows: {
                _: " ",
                0: " ",
                1: " "
            }
        }
    }

});
