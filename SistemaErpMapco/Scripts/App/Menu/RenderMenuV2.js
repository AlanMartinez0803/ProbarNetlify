"use strict";
var li = '<li class="nav-header">MENU PRINCIPAL</li>';
                    
var recursive = function (lista, isSubmenu) {

    for (var i in lista) {
        if (lista[i].SubMenu !== null) {

            if (lista[i].SubMenu.length > 0) {
                li += '<li id="liContenedor"' + i + '" class="liClase nav-item">'+
                '<a href="#" class="nav-link">'+
                '<i class="nav-icon ' + lista[i].Icon + '" ></i >'+
                    '<p>' + lista[i].Name + ''+
                ' <i class="right fas fa-angle-left"></i> ' +
                '</p>' +
                '</a > ';

                li += '<ul id="ulContenedor"' + i + '" class="ulContent nav nav-treeview" >';
                recursive(lista[i].SubMenu, true);
                li += '</ul>';
            }
            else {
                var target = lista[i].IdMenu == 30 || lista[i].IdMenu == 32 ? 'target="_blank"' : '';
                li += '<li id="liSub' + i + '" class="lisub nav-item">'+
                '<a class="nav-link" ' + target + ' href="' + lista[i].Url + '">'+
                '<i class="nav-icon ' + lista[i].Icon + '"></i>'+
                '<p>' + lista[i].Name + '</p>'+
                '</a>';
            }
        }
        else {
                var target = lista[i].IdMenu == 30 || lista[i].IdMenu == 32 ? 'target="_blank"' : '';
                li += '<li id="subLi' + i + '" class="nav-item">'+
                '<a class="nav-link" ' + target + ' href="' + lista[i].Url + '">'+
                '<i class=" nav-icon ' + lista[i].Icon + '"></i>'+
                '<p>' + lista[i].Name + '</p>' +
                '</a>';
        }
    }
    li += '</li>';
    return li;
};

var LlenarListMenu = function () {
    
    var url = window.location.href;
    var isHome = url.substring(url.lastIndexOf('/') + 1);
     
    if(isHome === "" || isHome === "home"){
        localStorage.removeItem('liContenido');
        localStorage.removeItem('ulContenido');

        //Obtengo ids
        localStorage.removeItem('IdLiContenido');
        localStorage.removeItem('IdUlContenido');
        localStorage.removeItem('IdLiSub');
    }
    
    var listMenu = JSON.parse(localStorage['ListMenu']);
    if (listMenu.length > 0) {
        var r = recursive(listMenu)
        $(".fillMenu").html("");
        $(".fillMenu").append(r);
        ActivarMenu();
    }
};

var ActivarMenu = function () {
    //Obtengo clases
    var ClassLi = localStorage.getItem('liContenido');
    var ClassUl = localStorage.getItem('ulContenido');

    //Obtengo ids
    var IdLi = localStorage.getItem('IdLiContenido');
    var IdUl = localStorage.getItem('IdUlContenido');
    var IdsubLi = localStorage.getItem('IdLiSub');

    //Asigno clases a los id
    // $("#" + IdLi).addClass(ClassLi);
    // $("#" + IdUl).addClass(ClassUl);
    $("#" + IdUl + " > #" + IdsubLi).addClass("active");
    $("#" + IdUl).parent().addClass("active");
};

$(document).ready(function () {
    
    /*Funciones para cargar al entrar a la pagina*/
    if ($('#menuAutenticated').val() === "true") {
        //$('.main-sidebar').html('');
        //$('.main-sidebar').append(MenuContainer);
        LlenarListMenu();
    }

    $(document).on('click', '.lisub', function () {

        if($(this).children("a").attr('target') !== "_blank"){
            //Li hijo
            var IdLiSub = $(this).attr("id");

            //Li padre
            var IdLiContenido = $(this).parent().parent().attr("id");
            var liContenido = $("#" + IdLiContenido).attr("id");

            //Ul 
            var IdUlContenido = $(this).parent().attr("id");
            var ulContenido = $("#" + IdUlContenido).attr("id");

            //Guardo ids
            localStorage.setItem('IdLiContenido', IdLiContenido);
            localStorage.setItem('IdUlContenido', IdUlContenido);
            localStorage.setItem('IdLiSub', IdLiSub);

            //Guardo clases
            localStorage.setItem('liContenido', liContenido);
            localStorage.setItem('ulContenido', ulContenido);
        }
    });

    //Filtrado de menu
    //$(document).on('keyup', '#findMenu', function () {
        
    //   //split the current value of searchInput
    //    var Filter = $(this).val().toUpperCase().split(" ");
    //    //create a jquery object of the rows
    //    var OriginalTbody = $('.fillMenu').find("li");

    //    var Finded = OriginalTbody;
    //    if(Finded.length === 1){
    //        var countCells = Finded.find('li');
    //        if(countCells.length === 1){
    //            $('.fillMenu').find("li").removeClass('active');
    //            return false;
    //        }
    //    }
    //    if ($(this).val() == "") {
    //        $('.fillMenu').find("li").removeClass('active');
    //        OriginalTbody.show();
    //        return;
    //    }
    //    //hide all the rows
    //    OriginalTbody.hide();

    //    //Recusively filter the jquery object to get results.
    //    Finded.filter(function (i, v) {
    //        var $t = $(this);
    //        for (var d = 0; d < Filter.length; ++d) {
    //            if ($t.text().toUpperCase().indexOf(Filter[d]) > -1) {
    //                return true;
    //            }
    //        }
    //        return false;
    //    })
    //    //show the rows that match.
    //    .show(function(){
    //        $('.fillMenu').find("li").addClass('active');
    //    });
        
    //    $(this).focus(function () {
    //        $('.fillMenu').find("li").removeClass('active');
    //        OriginalTbody.show();
    //        this.value = "";
    //        $(this).css({
    //            "color": "black"
    //        });
    //        $(this).unbind('focus');
    //    }).css({
    //        "color": "#C0C0C0"
    //    });

    //    $(this).focusout(function () {
    //        if(this.value === ""){
    //            $('.fillMenu').find("li").removeClass('active');
    //            OriginalTbody.show();
               
    //            $(this).css({
    //                "color": "black"
    //            });
    //            $(this).unbind('focus');
    //        }
    //    }).css({
    //        "color": "#C0C0C0"
    //    });
    //});
    /*fin funciones*/

});