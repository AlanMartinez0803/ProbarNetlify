'use strict';
var btnGuardarMenu = function (e) {
    e.preventDefault();

     $('.errorIcono').css({'display': 'none'});

      var classIcon = $('#Icon').val();


    if(classIcon == ""){
        $('.errorIcono').css({'display': 'block'});
        return false;
    }
        

    // if(classIcon.search('fa fa-') === -1){
    //    $('.errorIcono').css({'display': 'block'});
    //    return false;
    // }
    
    if (!$(".frmMenu").valid()) {
        return false;
    }

    Helpers.Landing(true);
    $.post("/Menu/CreateEdit", $.param($('.frmMenu').serializeArray()), GuardarSucess).fail(function (err) {Helpers.ErrorFunction(err)});
};

var GuardarSucess = function (Data) {
 	Helpers.Landing(false);
    Helpers.Alertas(Data.Error, Data.Mensaje);

    if(Data.Error)
        return false;
    
    Helpers.redirecToPage('/Menu/Index');
};

var getIdMenu = function () {
    var url = window.location.href;
    var IdMenu = url.substring(url.lastIndexOf('/') + 1);

    if (isNaN(parseInt(IdMenu))){
        Helpers.GetCombo("Menu","GetComboPropietariosMenu","#IdPropietarioMenu");
        return false;
    }

    if(parseInt(IdMenu) !== 0){
       GetMenuById(IdMenu);
    }
};

var GetMenuById = function (IdMenu) {
    Helpers.Landing(true);
    $.getJSON("/Menu/GetMenuById", { IdMenu: IdMenu }, BindMenuFinded, JSON).fail(function (err) {Helpers.ErrorFunction(err)});
};

var BindMenuFinded = function (Data) {
    if (Data.Data == null) {
        Helpers.Alertas(Data.Error,Data.Mensaje);
        return false;
    }

    $('#IdMenu').val(Data.Data.IdMenu);
    $('#IdMenuPadre').val(Data.Data.IdMenuPadre).trigger('chosen:updated');
    $('#Name').val(Data.Data.Name);
    $('#Action').val(Data.Data.Action);
    $('#Controller').val(Data.Data.Controller);
    $('#Parametro').val(Data.Data.Parametro);
    Helpers.GetCombo("Menu","GetComboPropietariosMenu","#IdPropietarioMenu",Data.Data.IdPropietarioMenu);
    if(Data.Data.MenuPrincipal === true){
        $('#chkMenuPrincipal').prop('checked', true);
        $('#hiddenMenuPrincipal').val(true);
    }else {
        $('#chkMenuPrincipal').prop('checked', false);
        $('#hiddenMenuPrincipal').val(false)
    }
    $('#Icon').val(Data.Data.Icon);
    Helpers.Landing(false);
};

var btnTest = function () {
    $('.errorIcono').css({'display': 'none'});

    var classIcon = $('#Icon').val();


    if(classIcon == "")
        return false;
    else {
        $('#PreviewIcon').removeClass();
        $('#PreviewIcon').addClass(classIcon);
    }
    
    if(classIcon.search('fa fa-') !== -1){
        $('#PreviewIcon').removeClass();
        $('#PreviewIcon').addClass(classIcon);
    }else{
        $('.errorIcono').css({'display': 'block'});
    }
};

$(document).ready(function () {
	Helpers.UseValidator();

	Helpers.AddFormToValidate('.frmMenu');

	Helpers.GetCombo('Menu', 'GetComboMenu', '#IdMenuPadre');
	$(document).on('click', '.btnGuardarMenu', btnGuardarMenu);
    $(document).on('click', '#btnTest', btnTest);

	$('.chosen').chosen().change();
	$('.chosen-container').css({ 'width': '100%' });

    $(document).on('change','#chkMenuPrincipal', function () {
        $(this).is(':checked') === true ? $('#hiddenMenuPrincipal').val(true) : $('#hiddenMenuPrincipal').val(false);
    });

	getIdMenu();
});