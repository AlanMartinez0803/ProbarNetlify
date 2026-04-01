$(function () {
    $.ajax({
        type: "GET",
        url: "/Json/GetPais",
        datatype: "Json",
        success: function (data) {
            $("#Pais").append($("<option/>").val("0").text("SELECCIONE UN PAIS"));
            $("#Estado").append($("<option/>").val("0").text("SELECCIONE UN ESTADO"));
            $("#Municipio").append($("<option/>").val("0").text("SELECCIONE UN MUNICIPIO"));
            $("#Localidad").append($("<option/>").val("0").text("SELECCIONE UNA LOCALIDAD"));
            $.each(data, function (i, row) {
                var $option = $("<option>");
                $option.val(row.IdPais);
                $option.html(row.NombrePais);
                $("#Pais").append($option);
            });
            if ($(".PaisHidden").val() > 0)
            {
                $("#Pais option[value=" + $(".PaisHidden").val() + "]").attr("selected", "selected");
            }
            else
            {
                $("#Pais option[value=0]").attr("selected", "selected");
            } 
        }

    });

    $(function () {
        $("#Pais").change(function () {
            if ($("#Pais").val() == 0) {
                $("#Estado").empty();
                $("#Estado").append($("<option/>").val("0").text("SELECCIONE UN ESTADO"));
                $("#Municipio").empty();
                $("#Municipio").append($("<option/>").val("0").text("SELECCIONE UN MUNICIPIO"));
                $("#Localidad").empty();
                $("#Localidad").append($("<option/>").val("0").text("SELECCIONE UNA LOCALIDAD"));
                return;
            }

            $.ajax({
                url: '/Json/GetEstado',
                type: "POST",
                dataType: "json",
                async: true,
                data: { 'id': $("#Pais").val() },
                success: function (items, responseText) {
                    $("#Estado").empty();
                    $("#Estado").append($("<option/>").val("0").text("SELECCIONE UN ESTADO"));
                    $.each(items, function (i, item) {
                        $("#Estado").append($("<option/>").val(item.IdEstado).text(item.NombreEstado));
                    });
                },
                error: function () {
                    alert('Error');
                }
            });

        });

        $("#Estado").change(function () {
            if ($("#Estado").val() == 0) {
                $("#Municipio").empty();
                $("#Municipio").append($("<option/>").val("0").text("SELECCIONE UN MUNICIPIO"));
                $("#Localidad").empty();
                $("#Localidad").append($("<option/>").val("0").text("SELECCIONE UNA LOCALIDAD"));
                return;
            }

            $.ajax({
                url: '/Json/GetMunicipio',
                type: "POST",
                dataType: "json",
                async: true,
                data: { 'id': $("#Estado").val() },
                success: function (items, responseText) {
                    $("#Municipio").empty();
                    $("#Municipio").append($("<option/>").val("0").text("SELECCIONE UN MUNICIPIO"));
                    $("#Localidad").empty();
                    $("#Localidad").append($("<option/>").val("0").text("SELECCIONE UNA LOCALIDAD"));
                    $.each(items, function (i, item) {
                        $("#Municipio").append($("<option/>").val(item.IdMunicipio).text(item.NombreMunicipio));
                    });
                },
                error: function () {
                    alert('Error');
                }
            });
        });

        $("#Municipio").change(function () {
            if ($("#Municipio").val() == 0) {
                $("#Localidad").empty();
                $("#Localidad").append($("<option/>").val(0).text("SELECCIONE UNA LOCALIDAD"));
                return;
            }

            $.ajax({
                url: '/Json/GetLocalidad',
                type: "POST",
                dataType: "json",
                async: true,
                data: { 'id': $("#Municipio").val() },
                success: function (items, responseText) {
                    $("#Localidad").empty();
                    $("#Localidad").append($("<option/>").val("0").text("SELECCIONE UNA LOCALIDAD"));
                    $.each(items, function (i, item) {
                        $("#Localidad").append($("<option/>").val(item.IdLocalidad).text(item.NombreLocalidad));
                    });
                },
                error: function () {
                    alert('Error');
                }
            });
        });

    });

});

$(function () {
        $.ajax({
            type: "POST",
            url: "/Json/GetEstado",
            datatype: "Json",
            data: { Pais:  $("#Pais").val() },
            success: function (data) {
                $.each(data, function (i, row) {
                    var $option = $("<option>");
                    $option.val(row.IdEstado);
                    $option.html(row.NombreEstado);
                    $("#Estado").append($option);
                });
            }
        });
    });

