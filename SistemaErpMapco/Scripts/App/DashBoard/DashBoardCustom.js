'use strict';

var getWidgets = function(){
    Helpers.GetAction("Home","GetWidgets",FillWidgets);
};

var FillWidgets = function(Data){
    if(!Data.Error){
        if(Data.AnticipoProveedor != null){
            fillChart(Data.AnticipoProveedor[0]);
        }
         if(Data.Karum != null){
            ShowKarumUpdate(Data.Karum);
        }
        if(Data.UsersActivity.length > 0){
            ShowUsersActivity(Data.UsersActivity);
        }
        if(Data.Depositos != null){
            ShowDepositosChart(Data.Depositos);
        }
    }
};

var getGridUsers = function(num){

    var numeroPag = isNaN(parseInt(num)) ? 1 : parseInt(num);
    var Params = new Object();
    Params.pagina= numeroPag;
    Params.numRenglones= 10;
    var jsonParams = JSON.stringify(Params);

    Helpers.GetActionWithParams("Home","GetIndexList",jsonParams,ShowUsersActivityList);
};

var fillChart = function(AnticipoProveedor){
    
    //-------------
    //- PIE CHART -
    //-------------
    // Get context with jQuery - using jQuery's .get() method.
    Helpers.Landing(true);
    var pieChartCanvas = $("#pieChart").get(0).getContext("2d");
    var myChart = new Chart(pieChartCanvas, {
        type: 'doughnut',
        data: {
            labels: [
                "Elaborado",
                "RecibidoEnCorporativo",
                "Contabilizado",
                "Pagado",
                "Aplicado",
                "Rechazado",
                "Cancelado"
            ],
            datasets: [{
                label: [],
                data: [
                    AnticipoProveedor.Elaborado, 
                    AnticipoProveedor.RecibidoEnCorporativo, 
                    AnticipoProveedor.Contabilizado, 
                    AnticipoProveedor.Pagado, 
                    AnticipoProveedor.Aplicado, 
                    AnticipoProveedor.Rechazado, 
                    AnticipoProveedor.Cancelado
                ],
                backgroundColor: [
                    "#f06c08",
                    "#edaa1e",
                    "#405869",
                    "#29a0c2",
                    "#00a65a",
                    "#cdcbd1",
                    "#8ba09d"
                ],
                borderColor: [
                    "#f06c08",
                    "#edaa1e",
                    "#405869",
                    "#29a0c2",
                    "#00a65a",
                    "#cdcbd1",
                    "#8ba09d"
                ],
                borderWidth: 1
            }]
        },
        options: {
            legend: {
                display: true,
                position:'right',
            },
            title: {
                display: true,
                position:'top',
                text: 'Anticipos a proveedor por estatus'
            }
        }
    });
    //-----------------
    //- END PIE CHART -
    //-----------------
    $('#chartAnticipos').removeAttr('hidden');
     Helpers.Landing(false);
};

var ShowKarumUpdate = function (Karum){
    $('#lblFechaConciliacion').html(Karum.UpdateConciliacion);
    $('#lblFechaReporteDiario').html(Karum.UpdateDiario);
    $('#infoKarum').attr('hidden',false);
};

var ShowUsersActivity = function(UsersActivity) {
    var pageShown =0;
    var totalRows=0;
    if (UsersActivity != null) {
        var row = '';
        $('.tUsers').html('');
        if (UsersActivity.length > 0) {
            pageShown =0;
            totalRows = typeof UsersActivity[0].Conteo === 'undefined' ? 0 : UsersActivity[0].Conteo;
            $.each(UsersActivity, function (i, Data) {
                pageShown = pageShown +1;
                var Online = Data.Online ==1 ?'color:#5cb85c !important;':'color:#d9534f !important;';
                row += '<tr>' +
                    '<td>' + Data.UserName + '</td>' +
                    '<td>' + Data.FechaRegistro + '</td>' +
                    '<td>' + Data.LastLogin + '</td>' +
                    '<td>' + Data.LastLoginIP + '</td>' +
                    '<td>' + Data.LastLogout + '</td>'+
                    '<td style="text-align: center;" ><i style="'+Online+'" class="fa fa-circle"></i></td></tr>';
            });
           } else {
            row = '<tr class="text-center"><td colspan="6">Sin Coincidencias</td></tr>';
        }
    } else {
        Helpers.Alertas(Data.Error, Data.Mensaje);
        row = '<tr class="text-center"><td colspan="6">Sin Coincidencias</td></tr>';
    }
    $('.tUsers').append(row);
    Helpers.pagedListCustom(10, totalRows, '#page-selection', '#pagination-info',pageShown);
    Helpers.Landing(false);
    $('#UsersActivity').attr('hidden',false);
};

var ShowUsersActivityList = function(Data) {
    var pageShown =0;
    var totalRows=0;
    var UsersActivity = Data.UsersActivity;
    if (UsersActivity != null) {
        var row = '';
        $('.tUsers').html('');
        if (UsersActivity.length > 0) {
            pageShown =0;
            totalRows = typeof UsersActivity[0].Conteo === 'undefined' ? 0 : UsersActivity[0].Conteo;
            $.each(UsersActivity, function (i, Data) {
                pageShown = pageShown +1;
                var Online = Data.Online ==1 ?'color:#5cb85c !important;':'color:#d9534f !important;';
                row += '<tr>' +
                    '<td>' + Data.UserName + '</td>' +
                    '<td>' + Data.FechaRegistro + '</td>' +
                    '<td>' + Data.LastLogin + '</td>' +
                    '<td>' + Data.LastLoginIP + '</td>' +
                    '<td>' + Data.LastLogout + '</td>'+
                    '<td style="text-align: center;" ><i style="'+Online+'" class="fa fa-circle"></i></td></tr>';
            });
           } else {
            row = '<tr class="text-center"><td colspan="6">Sin Coincidencias</td></tr>';
        }
    } else {
        Helpers.Alertas(Data.Error, Data.Mensaje);
        row = '<tr class="text-center"><td colspan="6">Sin Coincidencias</td></tr>';
    }
    $('.tUsers').append(row);
    Helpers.pagedListCustom(10, totalRows, '#page-selection', '#pagination-info',pageShown);
    Helpers.Landing(false);
    $('#UsersActivity').attr('hidden',false);
};

var ShowDepositosChart = function (DepositosChart){
    //-------------
    //- BAR CHART -
    //-------------
    // Get context with jQuery - using jQuery's .get() method.
    Helpers.Landing(true);
    var myBarChartCanvas  = $("#barChartDepositos").get(0).getContext("2d");
    var myChart = new Chart(myBarChartCanvas, {
        type: 'bar',
        data: {
            labels: [
                "Relacionados",
                "Disponibles"
            ],
            datasets: [{
                data: [
                    DepositosChart.Relacionados, 
                    DepositosChart.Disponibles
                ],

                backgroundColor: [
                    "#f06c08",
                    "#00a65a"
                ],

                borderColor: [
                    "#f06c08",
                    "#00a65a"
                ],
                borderWidth: 1
            }]
        },
        options: {
            legend: {
                display: false,
                position:'top',
            },
            title: {
                display: true,
                position:'top',
                text: 'Depositos'
            }
        }
    });
    //-----------------
    //- END PIE CHART -
    //-----------------

    $('#lblFechaCargaDepositos').html(DepositosChart.UltimaCarga);
    $('#chartDepositos').removeAttr('hidden');
     Helpers.Landing(false);
};


$(document).ready(function () {
    getWidgets();                

    Helpers.BootPageInitialize('#page-selection');
    $('#page-selection').on("page", function (event, num) {
        getGridUsers(num);
    });

    $( ".draggable" ).draggable();
    Helpers.DatePickerInitialize();

    // var connection = $.connection.SignalRHubs;
    // connection.client.getActivity = function ( Registro, UltimoInicio, UltimaSalida, Enlinea) {
        
    // }
    // $.connection.hub.start();


    Helpers.Landing(false);
});