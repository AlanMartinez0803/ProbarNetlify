'Use Strict';

$(document).ready(function () {
    $(".datepicker").attr("autocomplete", "off");
    
    $(document).tooltip({
        selector: "[title]",
        placement: "auto",
        track: true
    });

    $('.modal').on('shown.bs.modal', function (event) {
        event.preventDefault();

        //if($('.IFrame').length === 0){
        $('body').css({
            'cssText':  'overflow hidden !important'
        });
        //}

        var modalWidth = $(this).find('.modal-content').width();
        var modalHeight = $(this).find('.modal-content').height();

        $(this).find('.modal-body').css({
            'overflow-y': 'auto',
            'overflow-x': 'auto'
         });

        $(this).find('.modal-dialog').draggable({
            handle: ".modal-header"
        });

        //width: 924px; height: 837px;
        $(this).find('.modal-content').resizable({
          // alsoResize: ".modal-dialog",
          minHeight: modalWidth,
          minWidth: modalHeight + 10
        });
    });

    $('.modal').on('hidden.bs.modal', function (event) {
        event.preventDefault();
        //if($('.IFrame').length === 0){
        $('body').css({
             'cssText': 'overflow : visible !important'
        });
        //}
    });

    $(document).on('click', '#btnAcceptUpdate',function(e){
        e.preventDefault();
        Helpers.SetUpdateAlert(2);
    });

    $(document).on('keydown', function(event) {
        if (event.keyCode === 116) {
            if(!confirm("¿Desea actualizar esta pagina?")){
                return false; 
            }
        }
    });

    // Comentar esta linea cuando de vaya enviar mensaje de actualizacion, una vez 
    //cargada descomentarla para quitar el mensaje
    localStorage.removeItem("UpdateAlert");

    //activar las siguientes dos lineas cuando se vaya a programar actualizacion
    //para informar a los usuario que se realizara actualizacion a cierta hora. una vez 
    //cargada la actualizacion comentarlas.
    // Helpers.SetUpdateAlert(1);
    // Helpers.ShowUpdateAlert(5,true);
});