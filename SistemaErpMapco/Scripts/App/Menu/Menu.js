"use strict";
var totalRows = 0;
var maxrecords = 50;
var totalRowsCliente = 0;
var pageShown =0;

var GetAllMenu = function (num) {
	var numeroPag = isNaN(parseInt(num)) ? 1 : parseInt(num);
    $.getJSON("/Menu/GetMenuList",{pagina: numeroPag, numRenglones: maxrecords}, llenarTabla).fail(function (err) {Helpers.ErrorFunction(err)});
};
var llenarTabla = function (data) {
    if (data.Error) {
        Helpers.Alertas(true, data.Mensaje);
        return;
    }
    
    $('.tMenus').html('');
	var row = '';
	if (data.Data.length > 0) {
		 totalRows = typeof data.Data[0].Conteo === 'undefined' ? 0 : data.Data[0].Conteo;
            $.each(data.Data, function(i, Data) {
                pageShown = pageShown + 1;

			var MenuPrincipal = Data.MenuPrincipal === true ? "Menu Principal" : "Otros";
			var NombrePadre = Data.NombrePadre !== null? Data.NombrePadre : "Es Padre";
			var enableDisable = Data.Estatus == true ? '<span title="Desactivar"  class="btn btn-default btnEnableDisable" id="' + Data.IdMenu+'"><i class="fa fa-times" style="color: #dc5151"></i></span>' : 
			'<span title="Activar"  class="btn btn-default btnEnableDisable" id="' + Data.IdMenu+'" ><i class="fa fa-check" style="color: #7DAD3B"></i></span>';
			var URL = Data.URL !== null? Data.URL : "N/A"
			row += '<tr>' +
				'<td>' + Data.NombrePropietario + '</td>'+
			'<td>' + Data.NombreMenu + '</td>' +
			'<td>' + NombrePadre + '</td>'+
			'<td>' + URL + '</td>'+
			'<td>' + MenuPrincipal + '</td>'+
			'<td style="text-align: center;"><a title="Editar"  class="btn btn-default" href="/Menu/Crear/' + Data.IdMenu + '"><i class="fa fa fa-edit" style="color: #337ab7"></i></a></td>' +
			'<td style="text-align: center;">'+enableDisable+'</td>' +
			'</tr>';
			
		});
	}

    $('.tMenus').html(row);
     Helpers.pagedListCustom(maxrecords, totalRows, '#page-selection,#page-selection2', '#pagination-info', pageShown);
};
var btnEnableDisable = function () {
	var IdMenu = $(this).attr('Id');
	Helpers.Landing(true);

	var token = $('.frmToken input[name="__RequestVerificationToken"]').val();
	$.post("/Menu/EnableDisable",{__RequestVerificationToken: token,IdMenu:IdMenu}, enableDisableSuccess).fail(function (err) {Helpers.ErrorFunction(err)});
};
var enableDisableSuccess = function (Data) {
	Helpers.Landing(false);
    Helpers.Alertas(Data.Error, Data.Mensaje);

    if(!Data.Error)
    	GetAllMenu();
};
var findMenu = function () {
	Helpers.filterTable($(this), $('.tMenus'));
}
$(document).ready(function () {

	GetAllMenu();

	$(document).on('keyup', '.findMenu', findMenu);

	$(document).on('click', '.thSort', Helpers.sortTable);

	$(document).on('click', '.btnEnableDisable', btnEnableDisable);

	Helpers.BootPageInitialize('#page-selection,#page-selection2');
    $('#page-selection,#page-selection2').on("page", function (event, num) {
        GetAllMenu(num);
    });
});