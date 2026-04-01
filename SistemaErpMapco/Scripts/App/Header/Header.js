'use strict';

var updateAlert = function (data, alertCount) {
    if (alertCount === 0) {
        return false;
    }
    var notViewed = 0;
    var notificationsHolder = $('.notificationsHolder');
    notificationsHolder.empty();
    var notificationsTittle = $('.notificationsTittle');
    var notificationsNumberHolder = $('.labelNotificationNumber');
    if (alertCount > 1) {
        notificationsTittle.empty().html('Tiene ' + alertCount + ' notificaciónes nuevas');
    } else {
        notificationsTittle.empty().html('Tiene ' + alertCount + ' notificación nueva');
    }
    notificationsNumberHolder.empty().html(alertCount);
    //var snd = new Audio("/SoundEffects/242855__plasterbrain__friend-request.ogg"); // buffers automatically when created
    var ListAlerts = JSON.parse(localStorage.ListAlerts);
    var htmlList = typeof $('.notificationsHolder').html() == 'undefined' ? '' : $('.notificationsHolder').html();
    for (var i in data) {

        var content = "";
        var href = "";
        var style = "background-color: #ea4949;color: white;";
        //data.tipo: true = "Requisición"; false = Cotización;
        href = '/AnticipoProveedor/editar/' + data[i].id;

        

        content = data[i].isVisited ? '<li title="' + data[i].menssage + '"><a class="liAlert" href="' + href + '"> ' + data[i].menssage + ' </a><li/>' : '<li title="' + data[i].menssage + '"><a class="isNotVisited liAlert" href="' + href + '"> ' + data[i].menssage + '</a></li>';
        htmlList = content.concat('', htmlList);
        if (data[i].viewedBefore == false) {
            //una notificacion por alerta
            //Helpers.DesktopAlert(data[i].menssage+"(#"+data[i].id+")",href);
            //snd.play();
            //Helpers.PlaySound(true);
            notViewed = notViewed + 1;
            
            for (var j = 0; j <= ListAlerts.length; j++) {
                if (data[i].id === ListAlerts[j].id) {  //look for match with id
                    ListAlerts[j].viewedBefore = true;  //
                    break;  //exit loop since you found the alert
                }
            }
        }
    };
    localStorage.setItem('ListAlerts', null);
    localStorage.setItem("ListAlerts", JSON.stringify(ListAlerts));  //put the object back
    notificationsHolder.prepend(htmlList);
    // una sola notificacion con conteo de alertas
    // Helpers.DesktopAlert('Tiene '+alertCount+' Alertas Nuevas');
    if (notViewed > 0)
        Helpers.PlaySound(true);
};

var checkAlerts = function () {

    ///////**********************************************************************************
    //////// esto si sirve par ala versio nuueva de lsa alertas en una api aprte
    /*
     * ////var connection = $.connection.hub.url = "https://localhost:44374/";
    $.connection.hub.url = "http://localhost:1100";
    $.connection.configureLogging("");
    $.connection.hub.qs = { 'userName': '0000' };
    var tipoUsuario = "Proveedor";
    var cargoAlert = false;
    var myCount = 0;
    connection.on("updateUsers", (id, tipo, message, tipoBool, count) => {

        Helpers.PlaySound(true);
        cargoAlert = true;
        addLocalStorage(id, tipo, message, tipoUsuario, tipoBool);
        var listAlerts = "" + localStorage.getItem('ListAlerts') + "" === 'null' ? [] : JSON.parse(localStorage['ListAlerts']);
       
        if (listAlerts.length > 0) {
            
            myCount++;
        }
        if (myCount === count) {
            updateAlert(listAlerts, myCount);
        }
    });
    */
    ///////**********************************************************************************
    ////// Fin Api nueba
    ///////**********************************************************************************
    ///////**********************************************************************************

    ///////**********************************************************************************
    ////// alertas en sitio web todabia
    ///////**********************************************************************************
    ///////**********************************************************************************
    //$.connection.hub.url = "/AlertasHub";
    var connection = $.connection.alertasHub;
    var tipoUsuario = "Proveedor";
    var cargoAlert = false;
    var myCount = 0;
    connection.client.updateUsers = function (id, tipo, message, tipoBool, count) {
        cargoAlert = true;
        addLocalStorage(id, tipo, message, tipoUsuario, tipoBool);
        var listAlerts = "" + localStorage.getItem('ListAlerts') + "" === 'null' ? [] : JSON.parse(localStorage['ListAlerts']);
        var alertCount = 0;
        if (listAlerts.length > 0) {
            alertCount = listAlerts.length;
            myCount++;
        }
        if (myCount === count) {
            updateAlert(listAlerts, myCount);
        }
    }
    $.connection.hub.start();
    if (!cargoAlert) {
       var listAlerts = "" + localStorage.getItem('ListAlerts') + "" === 'null' ? [] : JSON.parse(localStorage['ListAlerts']);

       var alertCount = 0;

       if (listAlerts.length > 0) {
           alertCount = listAlerts.length;

           updateAlert(listAlerts, alertCount);
       }
    }
    ///////**********************************************************************************
    ////// fin alertas
    ///////**********************************************************************************
    ///////**********************************************************************************
};

var addLocalStorage = function (id, tipo, message, tipoUsuario, tipoBool) {
    var array = "";
    array = "ListAlerts";
    var oldAlerts = "" + localStorage.getItem('ListAlerts') + "" === 'null' ? [] : JSON.parse(localStorage.getItem('' + array + '')) || [];
    var isNew = true;
    var newAlert = {
        'id': id,
        'tipo': tipo,
        'menssage': message,
        'isVisited': false,
        'tipoBool': tipoBool,
        'viewedBefore': false
    };
    if (oldAlerts.length > 0) {
        for (var j = 0; j < oldAlerts.length; j++) {
            if (newAlert.id === oldAlerts[j].id) {  //look for match with id
                isNew = false;
                break;
            }
        }
        if (isNew == true) {
            oldAlerts.push(newAlert);
        }
    } else {
        oldAlerts.push(newAlert);
    }
    localStorage.setItem('' + array + '', JSON.stringify(oldAlerts));
    return;
};

var removeAlert = function (e) {
    e.preventDefault();
    var alertCount = 0;
    var array = "ListAlerts";
    var redirectRoute = $(this).attr("href");
    var idNotification = redirectRoute.substring(redirectRoute.lastIndexOf('/') + 1);
    var alertas = "" + localStorage.getItem('ListAlerts') + "" === 'null' ? [] : JSON.parse(localStorage['' + array + '']);
    for (var i = 0; i < alertas.length; i++) {
        if (idNotification === alertas[i].id) {
            alertas.splice(i, 1);
            alertCount = alertas.length - 1;
            // alertas[i].isVisited = true;
            break;
        }
    }
    localStorage.setItem('' + array + '', JSON.stringify(alertas));
    var notificationsTittle = $('.notificationsTittle');
    var notificationsNumberHolder = $('.labelNotificationNumber');
    if (alertCount > 1) {
        notificationsTittle.empty().html('Tiene ' + alertCount + ' notificaciones nuevas');
    } else {
        notificationsTittle.empty().html('Tiene ' + alertCount + ' notificación nueva');
    }
    if (alertCount === 0) {
        notificationsTittle.empty().html('No tiene notificaciones');
    }
    notificationsNumberHolder.empty().html(alertCount);
    window.location.href = redirectRoute;
};

var getAlertasByUser = function () {
    $.getJSON("/Home/GetAlertas", alertasFinded).fail(function (err) {Helpers.ErrorFunction(err)});
};

var alertasFinded = function (data) {
    if (data.Error)
        return false;
};

$(document).ready(function () {
     //localStorage.removeItem("ListAlertAdmin");
    //localStorage.removeItem("ListAlerts");

    //$(document).on('click', '.liAlert', removeAlert);
    if ($('#Auth').val() === "True") {
        //if (localStorage.getItem("ListAlerts") === null) {
        // localStorage.setItem('ListAlerts', null);
        //}

        // //COMENTAR O DESCOMENTAR PARA ACTIVAR O DESACTIVAR HUB DE NOTIFICACIONES
        // //Helpers.GetPermissionForDesktopAlert();
        // checkAlerts();
        // setTimeout(function () {
        //     getAlertasByUser();
        // }, 1000);
        // //Helpers.InactivityNotify();
    }

    if (localStorage.getItem("NombreCompleto") !== null && localStorage.getItem("SucursalSeleccionada") !== null) {
        var NombreCompleto = localStorage.getItem("NombreCompleto");
        var SucursalSeleccionada = localStorage.getItem("SucursalSeleccionada");
        var LocalIP = localStorage.getItem("LocalIP");

        if(NombreCompleto !== "" && SucursalSeleccionada !== "" && LocalIP !==""){
            $('#profileInfo').html('');

            let ProfileInfo = `<small class="col-12 text-center">${NombreCompleto}</small>
                            <small class="col-12 text-center">Sucursal: ${SucursalSeleccionada}</small>
                            <small class="col-12 text-center">IP: ${LocalIP}</small>`

            $('#profileInfo').html(ProfileInfo);

            //$('#profileInfo').html('<small>'+NombreCompleto+'</small>'+'<small>Sucursal: '+SucursalSeleccionada+'</small><small>IP: '+LocalIP+'</small>');
        }
    }
});