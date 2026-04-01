"use strict";
var divmsg = 0;
var vQuill;
//Decodificar caracteres 
var xml_special_to_escaped_one_map = {
    '&': '&amp;',
    '"': '&quot;',
    '<': '&lt;',
    '>': '&gt;',
    'á': '&aacute;',
    'é': '&eacute;',
    'í': '&iacute;',
    'ó': '&oacute;',
    'ú': '&uacute;',
    'ñ': '&ntilde;',
    'Á': '&Aacute;',
    'É': '&Eacute;',
    'Í': '&Iacute;',
    'Ó': '&Oacute;',
    'Ú': '&Uacute;',
    'Ñ': '&Ntilde;'
};

var escaped_one_to_xml_special_map = {
    '&amp;': '&',
    '&quot;': '"',
    '&lt;': '<',
    '&gt;': '>',
    '&aacute;': 'á',
    '&eacute;': 'é',
    '&iacute;': 'í',
    '&oacute;': 'ó',
    '&uacute;': 'ú',
    '&ntilde;': 'ñ',
    '&Aacute;': 'Á',
    '&Eacute;': 'É',
    '&Iacute;': 'Í',
    '&Oacute;': 'Ó',
    '&Uacute;': 'Ú',
    '&Ntilde;': 'Ñ'
};

// patron del RFC, persona moral
var _rfc_pattern_pm = "^(([A-ZÑ&]{3})([0-9]{2})([0][13578]|[1][02])(([0][1-9]|[12][\\d])|[3][01])([A-Z0-9]{3}))|" +
    "(([A-ZÑ&]{3})([0-9]{2})([0][13456789]|[1][012])(([0][1-9]|[12][\\d])|[3][0])([A-Z0-9]{3}))|" +
    "(([A-ZÑ&]{3})([02468][048]|[13579][26])[0][2]([0][1-9]|[12][\\d])([A-Z0-9]{3}))|" +
    "(([A-ZÑ&]{3})([0-9]{2})[0][2]([0][1-9]|[1][0-9]|[2][0-8])([A-Z0-9]{3}))$";

// patron del RFC, persona fisica
var _rfc_pattern_pf = "^(([A-ZÑ&]{4})([0-9]{2})([0][13578]|[1][02])(([0][1-9]|[12][\\d])|[3][01])([A-Z0-9]{3}))|" +
    "(([A-ZÑ&]{4})([0-9]{2})([0][13456789]|[1][012])(([0][1-9]|[12][\\d])|[3][0])([A-Z0-9]{3}))|" +
    "(([A-ZÑ&]{4})([02468][048]|[13579][26])[0][2]([0][1-9]|[12][\\d])([A-Z0-9]{3}))|" +
    "(([A-ZÑ&]{4})([0-9]{2})[0][2]([0][1-9]|[1][0-9]|[2][0-8])([A-Z0-9]{3}))$";

var specialElementHandlers = {
    // element with id of "bypass" - jQuery style selector
    '.no-export': function (element, renderer) {
        // true = "handled elsewhere, bypass text extraction"
        return true;
    }
};

//Agrega funcion de exportar a elementos generados dentro de un canvas
var btnExportChart = '<span title="" id="btnExportChart" class="btn btn-default " data-original-title="Descargar"><i class="fa fa-download" style="color:#7DAD3B"></i></span>';

var btnExportTable = '<div class="divExportTable col-lg-12">' +
    '<span id="btnExportExcel"  title="Exportar a excel (Solo tablas)"  class="btn btn-default "><i class="fa fa-file-excel-o" style="color:#0f8753"></i></span> ' +
    '<span id="btnExportCSV"  title="Exportar a CSV (Solo tablas)"  class="btn btn-default "><i class="fas fa-file-csv" style="color:#0f8753"></i></span> ' +
    '<span id="btnExportPDF"  title="Exportar a PDF (Solo tablas)"  class="btn btn-default "><i class="fa fa-file-pdf-o" style="color:#0f8753"></i></span>' +
    '</div>';

const btnExportTableV2 = '<div class="divExportTable col-lg-12">' +
    '<span id=""  title="Exportar a excel (Solo tablas)"  class="btn btn-default btnExportExcel"><i class="fa fa-file-excel-o" style="color:#0f8753"></i></span> ' +
    '<span id=""  title="Exportar a CSV (Solo tablas)"  class="btn btn-default btnExportCSV"><i class="fas fa-file-csv" style="color:#0f8753"></i></span> ' +
    '<span id=""  title="Exportar a PDF (Solo tablas)"  class="btn btn-default btnExportPDF"><i class="fa fa-file-pdf-o" style="color:#0f8753"></i></span>' +
    '</div>';

var Helpers = {
    PermisosPantallEnum: Object.freeze({ SoloLectura: 1, Agregar: 2, Editar: 3, Eliminar: 3, Buscar: 3, FacturarNegativo: 6 }),
    VerifySession: function (Controller, Action) {
        Helpers.GetAction(Controller, Action, function (Data) {
            if (Data.errorLogin) {
                Helpers.Alertas(true, "Sesion caducada");
                if (Data.ErrorIdentity) {
                    $('#logOffForm').submit();
                } else {
                    setTimeout(function () {
                        window.location.href = '/Account/Login/?ReturnUrl=' + window.location.pathname;
                        //window.location.href = '/Account/Login/';
                    }, 1500);
                }
            } else {
                Helpers.Alertas(true, "Se perdio el enlace");
                Helpers.Landing(false);
            }
        });
    },
    redirecToPage: function (Path) {
        setTimeout(function () {
            window.location.href = Path;
        }, 1500);
    },
    UpdateLocation: function (url) {
        if (typeof (history.pushState) != "undefined") {
            var obj = { Page: url, Url: url };
            history.pushState(obj, obj.Page, obj.Url);
        } else {
            alert("Browser does not support HTML5.");
        }
    },
    GetDiferenceBetweenDates: function (I, F) {
        $('body').append('<div id="divComparerDates" style="display:none"></div>');
        var Content = '<input value="" type="text" name="" id="ComparaI" class="form-control datepicker" maxlength=""><input value="" type="text" name="" id="ComparaF" class="form-control datepicker" maxlength="">';
        $('#divComparerDates').html('');
        $('#divComparerDates').append(Content);

        Helpers.DatePickerSetValue('#ComparaI', I);
        Helpers.DatePickerSetValue('#ComparaF', F);

        var end = $('#ComparaI').datepicker("getDate");
        var start = $('#ComparaF').datepicker("getDate");
        var days = (end - start) / (1000 * 60 * 60 * 24);

        $('#divComparerDates').remove();

        return Math.round(days);
    },
    GetTodayDate: function (withHour = false) {
        var currentDate = new Date();
        var day = currentDate.getDate();
        var month = currentDate.getMonth() + 1;
        var year = currentDate.getFullYear();
        var hour = currentDate.getHours();

        month = month < 10 ? '0' + month : month;

        day = day < 10 ? '0' + day : day;

        var today = '';
        if (!withHour) {
            today = day + '/' + month + '/' + year;
        } else {
            today = day + '/' + month + '/' + year + ' ' + hour;
        }
        return today;
    },
    FormatDate: function (jsonDate, withHour) {
        var dateString = jsonDate.substr(6);

        var date = new Date(parseInt(dateString));

        var day = date.getDate();

        var month = date.getMonth() + 1;

        var year = date.getFullYear();

        var hour = date.getHours();

        month = month < 10 ? '0' + month : month;

        day = day < 10 ? '0' + day : day;

        var formattedDate = '';
        if (!withHour) {
            formattedDate = day + '/' + month + '/' + year;
        } else {
            formattedDate = day + '/' + month + '/' + year + ' ' + hour;
        }
        return formattedDate;
    },
    FormatTime: function (jsonTime) {
        var timeString = jsonTime.substr(6);
        var time = new Date(parseInt(timeString));
        var hora = time.getHours();
        var minutos = time.getMinutes();
        hora = hora < 10 ? '0' + hora : hora;
        minutos = minutos < 10 ? '0' + minutos : minutos;

        var formattedTime = hora + ':' + minutos;
        return formattedTime;
    },
    DatePickerSetValue: function (element, value) {
        $('' + element + '').datepicker({
            format: "dd/mm/yyyy",
            language: "es",
            orientation: "auto",
            zIndexOffset: 1032,
            autoclose: true,
            todayHighlight: true,
            firstDay: 1,
            pickTime: false
            //ignoreReadonly: true
        }).datepicker("setDate", value);
    },
    DatePickerInitialize: function (Element, Today = false) {
        Element = typeof Element == 'undefined' ? '.datepicker' : Element;
        var currentDate = new Date().getFullYear();
        //var dateNow = currentDate - (currentDate - 2000);

        var dateNow = Today ? new Date() : currentDate - (currentDate - 2000);

        $('' + Element + '').datepicker({
            format: "dd/mm/yyyy",
            startDate: Today ? dateNow : "-" + dateNow + "y",
            language: "es",
            orientation: "auto",
            zIndexOffset: 1032,
            autoclose: true,
            todayHighlight: true,
            pickTime: false
            //ignoreReadonly: true

        });
        //.datepicker("setDate", Helpers.GetTodayDate(false));
        $('.datepicker').attr('placeholder', 'dd/mm/aaaa');
    },
    YearPickerInitialize: function () {
        $('.date-picker-year').datepicker({
            format: "yyyy",
            weekStart: 1,
            startDate: "-" + new Date().getFullYear() - (new Date().getFullYear() - 2000) + "y",
            endDate: new Date().getFullYear() + 'y',
            orientation: "bottom",
            language: "es",
            keyboardNavigation: false,
            viewMode: "years",
            minViewMode: "years",
            autoclose: true
        });
        //.datepicker("setDate",new Date().getFullYear());
    },
    soloLetras: function (event, value) {
        var texts = /^[a-zñA-ZÑáéíóúÁÉÍÓÚ\:\,\s]*$/

        if (event !== null) {
            if (event.which != 8) {
                var text = String.fromCharCode(event.which);
                if (!texts.test(text)) {
                    event.preventDefault();
                    return false;
                }
            }
        } else {
            if (!texts.test(value))
                return false;
            return true;
        }
    },
    soloNumeros: function (e, value) {
        //console.log(event.which);

        if ($.inArray(e.keyCode, [46, 8, 9, 27, 13, 110, 190]) !== -1 ||
            // Allow: Ctrl+A, Command+A
            (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) ||
            // Allow: home, end, left, right, down, up
            (e.keyCode >= 35 && e.keyCode <= 40)) {
            if (isNaN(String.fromCharCode(e.keyCode))) {
                event.preventDefault();
                return false;
            }
            // let it happen, don't do anything
            return;
        }
        if (!(e.keyCode >= 48 && e.keyCode <= 57)) {
            event.preventDefault();
            return false;
        } else {
            return true;
        }

        // if ($.inArray(e.keyCode, [46, 8, 9, 27, 13, 110, 190]) !== -1 ||
        //      // Allow: Ctrl+A, Command+A
        //     (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) || 
        //      // Allow: home, end, left, right, down, up
        //     (e.keyCode >= 35 && e.keyCode <= 40)) {
        //          // let it happen, don't do anything
        //          return;
        // }
        // // Ensure that it is a number and stop the keypress
        // if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
        //     e.preventDefault();
        // }

        // if (event !== null) {
        //     if (event.which != 8 && isNaN(String.fromCharCode(event.which))) {
        //         event.preventDefault();
        //         return false;
        //     }
        //     return true;
        // } else {
        //     if (isNaN(value))
        //         return false;
        //     return true;
        // }
    },
    money: function (event, value) {

        if (event !== null) {
            if (event.which != 8 && event.which != 46 && isNaN(String.fromCharCode(event.which))) {
                event.preventDefault();
                return false;
            }
            var valueArray = event.target.value.split('.');
            if (valueArray.length > 1) {
                if ((valueArray[1]).length >= 2) {
                    event.preventDefault();
                    return false;
                }

            }
            return true;
        } else {
            if (isNaN(value)) {
                event.preventDefault();
                return false;
            }
            return true;
        }
    },
    DecimalAsTime: function (value) {
        value = typeof value === 'undefined' ? 0 : value;

        // Get the total hours
        const hours = Math.floor(value);
        // Get the remaining minutes
        const minutes = Math.round((value - hours) * 60);
        // Format the time as HH:MM
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    },
    TimeAsDecimal: function (value) {
        value = typeof value === 'undefined' ? '0:00' : value;

        // Split the time string into hours and minutes
        const [hours, minutes] = value.split(':').map(Number);
        // Convert to decimal
        const decimalTime = hours + (minutes / 60);
        // Return the decimal value formatted to two decimal places
        return decimalTime.toFixed(2);
    },
    validarEmail: function (text) {
        var expr = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        if (!expr.test(text))
            return false;
        return true;
    },
    ValidaRFC: function (RFC, TipoPersona) {
        var RFC = typeof RFC === 'undefined' ? "" : RFC;
        var tipoPersona = typeof TipoPersona === 'undefined' ? -1 : TipoPersona;

        var longitudCorrecta = false;
        var valid = '';

        switch (tipoPersona) {
            case 1:
                longitudCorrecta = (RFC.length === 13);
                valid = /^(([A-ZÑ]|[a-zñ]){4})([0-9]{6})((([A-Z]|[a-z]|[0-9]){3}))/;
                break;
            case 2:
                longitudCorrecta = (RFC.length === 13 || RFC.length === 12);
                //longitudCorrecta = (RFC.length === 12); Se Modifico la Persona Moral para que pudieran seleccionar el RFC Generico  Carlos Cruz 24/06/2023
                //valid = /^(([A-ZÑ]|[a-zñ]){3})([0-9]{6})((([A-Z]|[a-z]|[0-9]){3}))/;
                //valid = /^(([A-ZÑ]|[a-zñ]){3})([0-9]{6})((([A-Z]|[a-z]|[0-9]){3}))/;
                break;
            case 3:
                longitudCorrecta = (RFC.length === 13);
                valid = /^(([A-ZÑ]|[a-zñ]){4})([0-9]{6})((([A-Z]|[a-z]|[0-9]){3}))/;
                break;
            default:
                Helpers.Alertas(true, 'Debe seleccionar un tipo de persona');
                return false;
                break;

        }
        if (!longitudCorrecta) {
            switch (tipoPersona) {
                case -1:
                    Helpers.Alertas(true, '(RFC) Debe seleccionar un tipo de persona');
                    return false;
                    break;
                case 1:
                    Helpers.Alertas(true, '(RFC) Persona física solo admite 13 caracteres ');
                    return false;
                    break;
                case 2:
                    Helpers.Alertas(true, '(RFC) Persona moral solo admite 12 caracteres');
                    return false;
                    break;
                case 3:
                    Helpers.Alertas(true, '(RFC) Persona física con actividad empresarial solo admite 13 caracteres');
                    return false;
                    break;
                default:
                    Helpers.Alertas(true, 'Debe seleccionar un tipo de persona');
                    return false;
                    break;
            }
        }
        //if (!valid.test(RFC)) {
        //    Helpers.Alertas(true, '(RFC) El formato es incorrecto');
        //    return false;
        //}
        return true;
    },
    //Función para validar una CURP
    ValidaCURP: function (curp) {
        var re = /^([A-Z][AEIOUX][A-Z]{2}\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])[HM](?:AS|B[CS]|C[CLMSH]|D[FG]|G[TR]|HG|JC|M[CNS]|N[ETL]|OC|PL|Q[TR]|S[PLR]|T[CSL]|VZ|YN|ZS)[B-DF-HJ-NP-TV-Z]{3}[A-Z\d])(\d)$/,
            validado = curp.match(re);

        if (!validado) //Coincide con el formato general?
            return false;

        //Validar que coincida el dígito verificador
        function digitoVerificador(curp17) {
            //Fuente https://consultas.curp.gob.mx/CurpSP/
            var diccionario = "0123456789ABCDEFGHIJKLMNÑOPQRSTUVWXYZ",
                lngSuma = 0.0,
                lngDigito = 0.0;
            for (var i = 0; i < 17; i++)
                lngSuma = lngSuma + diccionario.indexOf(curp17.charAt(i)) * (18 - i);
            lngDigito = 10 - lngSuma % 10;
            if (lngDigito == 10) return 0;
            return lngDigito;
        }

        if (validado[2] != digitoVerificador(validado[1]))
            return false;

        return true; //Validado
    },
    sortTable: function () {

        // Helper functions defined outside of main flow
        const getCellValue = (row, index) => $(row).children('td').eq(index).text().trim();

        const isDate = (value) => /^\d{2}\/\d{2}\/\d{4}$/.test(value);

        const comparer = (index, asc) => (a, b) => {
            const valA = getCellValue(a, index);
            const valB = getCellValue(b, index);
            const order = asc ? 1 : -1;

            if (isDate(valA) && isDate(valB)) {
                return (new Date(valA) - new Date(valB)) * order;
            }
            if ($.isNumeric(valA) && $.isNumeric(valB)) {
                return (valA - valB) * order;
            }
            return valA.toString().localeCompare(valB.toString()) * order;
        };

        // Main logic
        const table = $(this).closest('table');
        const rows = table.find('tr:gt(0)').toArray();

        if (rows.length <= 1) {
            sorting = false;
            return false;
        }

        // Handle sort state
        if (this.asc === undefined) {
            this.asc = true;
        } else {
            this.asc = !this.asc;
        }

        // Perform sort
        rows.sort(comparer($(this).index(), this.asc));

        // Update DOM
        rows.forEach(row => table.append(row));

        // Update sort icon
        $('#sortIcon').remove();
        const sortIcon = this.asc
            ? '<i id="sortIcon" class="glyphicon glyphicon-sort-by-attributes pull-right" style="color: #fff"></i>'
            : '<i id="sortIcon" class="glyphicon glyphicon-sort-by-attributes-alt pull-right" style="color: #fff"></i>';
        $(this).append(sortIcon);

        return true;
    },
    sortTable: function (e, wholeText = true) {

        // Helper functions defined outside of main flow
        const getCellValue = (row, index, wholeText) => wholeText ? $(row).children('td').eq(index).text().trim() : $(row).children('td').eq(index)[0].firstChild.data.trim();

        const isDate = (value) => /^\d{2}\/\d{2}\/\d{4}$/.test(value);

        const comparer = (index, asc) => (a, b) => {
            const valA = getCellValue(a, index);
            const valB = getCellValue(b, index);
            const order = asc ? 1 : -1;

            if (isDate(valA) && isDate(valB)) {
                return (new Date(valA) - new Date(valB)) * order;
            }
            if ($.isNumeric(valA) && $.isNumeric(valB)) {
                return (valA - valB) * order;
            }
            return valA.toString().localeCompare(valB.toString()) * order;
        };

        // Main logic
        const table = e.closest('table');
        const rows = table.find('tr:gt(0)').toArray();

        if (rows.length <= 1) {
            sorting = false;
            return false;
        }

        // Handle sort state
        if (this.asc === undefined) {
            this.asc = true;
        } else {
            this.asc = !this.asc;
        }

        // Perform sort
        rows.sort(comparer($(e).index(), this.asc));

        // Update DOM
        rows.forEach(row => table.append(row));

        // Update sort icon
        $('#sortIcon').remove();
        const sortIcon = this.asc
            ? '<i id="sortIcon" class="glyphicon glyphicon-sort-by-attributes pull-right" style="color: #fff"></i>'
            : '<i id="sortIcon" class="glyphicon glyphicon-sort-by-attributes-alt pull-right" style="color: #fff"></i>';
        $(e).append(sortIcon);

        return true;
    },

    setActiveTr: function () {
        $('tr').removeClass('selected');
        $(this).closest('tr').addClass('selected');
    },
    redirectLogin: function () {
        setTimeout(function () {
            //$('#logOffForm').submit();
            window.location.href = '/Account/Login';
        }, 1500);
    },
    pagedList: function (maxrecords, totalRows, pageShown) {
        $("#page-selection").html('');
        $("#pagination-info").html('');
        var botones = 1;
        if (totalRows === 0)
            botones = 0;

        if (maxrecords < totalRows) {

            var Division = parseInt(totalRows / maxrecords) > 0 ? parseInt(totalRows / maxrecords) : 1;

            botones = totalRows % maxrecords > 0 ? (Division + 1) : Division;

        }


        pageShown = pageShown == "" || typeof pageShown == 'undefined' ? "" : '<label>Mostrando: <span class="badge badge-primary">' + pageShown + '</span> <label>';
        $("#page-selection").bootpag({
            total: botones,
            maxVisible: 5,
            leaps: false,
            firstLastUse: true,
            first: '← Primero',
            last: 'Ultimo →',
            wrapClass: 'pagination',
            activeClass: 'active',
            disabledClass: 'disabled',
            nextClass: 'next',
            prevClass: 'prev',
            lastClass: 'last',
            firstClass: 'first'
        });
        $("#pagination-info").html(pageShown + '<label> Total de registros:  <span class="badge badge-primary">' + totalRows + '</span>Total de páginas: <span class="badge badge-primary">' + botones + '</span></label>');
    },
    pagedListCustom: function (maxrecords, totalRows, divBotones, divInfo, pageShown) {
        $(divBotones).html('');
        $(divInfo).html('');

        var botones = 1;
        if (totalRows === 0)
            botones = 0;

        if (maxrecords < totalRows) {

            var Division = parseInt(totalRows / maxrecords) > 0 ? parseInt(totalRows / maxrecords) : 1;

            botones = totalRows % maxrecords > 0 ? (Division + 1) : Division;
        }

        pageShown = pageShown == "" || typeof pageShown == 'undefined' ? "" : '<label>Mostrando: <span class="badge badge-primary">' + pageShown + '</span> <label>';
        $(divBotones).bootpag({

            total: botones,
            maxVisible: 5,
            leaps: false,
            firstLastUse: true,
            first: '← Primero',
            last: 'Ultimo →',
            wrapClass: 'pagination',
            activeClass: 'active',
            disabledClass: 'disabled',
            nextClass: 'next',
            prevClass: 'prev',
            lastClass: 'last',
            firstClass: 'first'
        });
        $(divInfo).html(pageShown + '<label> Total de registros:  <span class="badge badge-primary">' + totalRows + '</span>Total de páginas: <span class="badge badge-primary">' + botones + '</span></label>');
    },
    noEvents: function (e) {
        e.preventDefault();
        return false;
    },
    filterTable: function (input, tbody) {

        //split the current value of searchInput
        var Filter = $(input).val().toUpperCase().split(" ");
        //create a jquery object of the rows
        var OriginalTbody = $(tbody).find("tr");

        var Finded = OriginalTbody;
        if (Finded.length === 1) {
            var countCells = Finded.find('td');
            if (countCells.length === 1)
                return false;
        }

        if ($(input).val() == "") {
            OriginalTbody.show();
            return;
        }
        //hide all the rows
        OriginalTbody.hide();

        //Recusively filter the jquery object to get results.
        Finded.filter(function (i, v) {
            var $t = $(this);
            for (var d = 0; d < Filter.length; ++d) {
                if ($t.text().toUpperCase().indexOf(Filter[d]) > -1) {
                    return true;
                }
            }
            return false;
        })
            //show the rows that match.
            .show();
        $(input).focus(function () {
            OriginalTbody.show();
            this.value = "";
            $(this).css({
                "color": "black"
            });
            $(this).unbind('focus');
        }).css({
            "color": "#C0C0C0"
        });
    },
    Alertas: function (Error, Mensaje, Titulo, Tiempo) {
        let timeO = typeof Tiempo === "undefined" ? 3000 : Tiempo;
        let title = typeof Titulo === "undefined" ? "" : Titulo;
        divmsg = typeof divmsg === "undefined" ? 1 : divmsg += 1;

        //if(divmsg === 0){
        //    divmsg += 1
        //} else {
        //    $('#' + divmsg + '.divMsg').remove();
        //   clearTimeout(timeO);
        //   divmsg -= 1;
        //   divmsg += 1;
        //}

        let messageBox = $('body').find('.divMsg');

        //if (messageBox.length > 0 && divmsg > 0) {
        //    $('.divMsg').remove();
        //}

        //if (messageBox.length > 0) {
        //    divmsg = 1;
        //}

        $('body').append('<div class="divMsg row" id="' + divmsg + '" style="display:none" role="alert" onclick="this.remove()"></div>');

        let Content = '<div class="panel-heading msgTitle col-sm-12 col-md-12 col-lg-12" id="' + divmsg + '" onclick="this.remove()"></div>' +
            '<div class="panel-body">' +
            '<div class="row">' +
            '<div class="col-lg-3 col-md-3 col-xs-3"><i class="icoMsg" id="' + divmsg + '"></i>' +
            '</div><div class="col-lg-9 col-md-9 col-sm-9 col-xs-9"><p class="msgContent" id="' + divmsg + '" onclick="this.remove()"></p></div>' +
            '</div>' +
            '</div>';

        $('#' + divmsg + '.divMsg').html('');
        $('#' + divmsg + '.divMsg').append(Content);

        if (Error == false) {
            $('#' + divmsg + '.divMsg').addClass('panel panel-success');
            $('#' + divmsg + '.msgHead').addClass('panel panel-success');
            $('#' + divmsg + '.icoMsg').addClass('fa fa-check');
        } else {
            $('#' + divmsg + '.divMsg').addClass('panel panel-danger');
            $('#' + divmsg + '.msgHead').addClass('panel panel-danger');
            $('#' + divmsg + '.icoMsg').addClass('fa fa-remove');
        }

        $('#' + divmsg + '.msgTitle').text(title);
        $('#' + divmsg + '.msgContent').append(Mensaje);

        $('#' + divmsg + '.divMsg').fadeIn(100);

        if (Error)
            $('#' + divmsg + '.divMsg').effect("shake", "slow");

        if ($('.divMsg').length > 1)
            timeO += timeO

        let timeout = setTimeout(function () {
            $('#' + divmsg + '.divMsg').fadeOut(100, function () {
                $('#' + divmsg + '.divMsg').remove();
                divmsg -= 1;
            });
        }, timeO);
    },
    AlertasAPI: function (Success, Mensaje, Titulo, Tiempo) {
        let timeO = typeof Tiempo === "undefined" ? 3000 : Tiempo;
        let title = typeof Titulo === "undefined" ? "" : Titulo;
        divmsg = typeof divmsg === "undefined" ? 1 : divmsg += 1;

        //if(divmsg === 0){
        //    divmsg += 1 
        //}else if (divmsg === 1){
        //    divmsg += 1 
        //    $('.divMsg#' + divmsg).remove();
        //} else {
        //    divmsg += 1; 
        //    $('.divMsg#' + divmsg).remove();
        //    // clearTimeout(timeout);
        //    // divmsg -= 1;
        //}

        $('body').append('<div class="divMsg row" id="' + divmsg + '" style="display:none" role="alert" onclick="this.remove()"></div>');

        let Content = '<div class="panel-heading msgTitle col-sm-12 col-md-12 col-lg-12" id="' + divmsg + '" onclick="this.remove()"></div>' +
            '<div class="panel-body">' +
            '<div class="row">' +
            '<div class="col-lg-3 col-md-3 col-xs-3"><i class="icoMsg" id="' + divmsg + '"></i>' +
            '</div><div class="col-lg-9 col-md-9 col-sm-9 col-xs-9"><p class="msgContent" id="' + divmsg + '" onclick="this.remove()"></p></div>' +
            '</div>' +
            '</div>';

        $('#' + divmsg + '.divMsg').html('');
        $('#' + divmsg + '.divMsg').append(Content);

        if (Success) {
            $('#' + divmsg + '.divMsg').addClass('panel panel-success');
            $('#' + divmsg + '.msgHead').addClass('panel panel-success');
            $('#' + divmsg + '.icoMsg').addClass('fa fa-check');
        } else {
            $('#' + divmsg + '.divMsg').addClass('panel panel-danger');
            $('#' + divmsg + '.msgHead').addClass('panel panel-danger');
            $('#' + divmsg + '.icoMsg').addClass('fa fa-remove');
        }

        $('#' + divmsg + '.msgTitle').text(title);
        $('#' + divmsg + '.msgContent').append(Mensaje);

        $('#' + divmsg + '.divMsg').fadeIn(100);

        if (!Success)
            $('#' + divmsg + '.divMsg').effect("shake", "slow");

        if ($('.divMsg').length > 1)
            timeO += timeO

        let timeout = setTimeout(function () {
            $('#' + divmsg + '.divMsg').fadeOut(100, function () {
                $('#' + divmsg + '.divMsg').remove();
                divmsg -= 1;
            });
        }, timeO);

        // if(divmsg > 1){
        //     if($('#' + divmsg-1 + '.divMsg' ).length === 0){
        //         //$("html, body").animate({ scrollTop: 0 }, "slow");
        //         var timeout = setTimeout(function () {
        //                 $('#' + divmsg + '.divMsg').fadeOut(100, function () {
        //                 $('#' + divmsg + '.divMsg').remove();
        //                 divmsg -= 1;
        //             });
        //         }, timeO + timeO);
        //     }
        // }else {
        //     //$("html, body").animate({ scrollTop: 0 }, "slow");
        //     var timeout = setTimeout(function () {
        //         $('#' + divmsg + '.divMsg').fadeOut(100, function () {
        //             $('#' + divmsg + '.divMsg').remove();
        //             divmsg -= 1;
        //         });

        //     }, timeO);
        // }
    },
    progressB: function (status, container) {
        container.html('');
        var result = "";
        switch (status) {
            case "loading":
                result += "<div class='progress'>" +
                    "<div class='progress-bar progress-bar-primary progress-bar-striped progress-bar-animated active' role='progressbar' aria-valuenow='50' aria-valuemin='0' aria-valuemax='100' style='width: 50%'>" +
                    "<span class='sr-only'>50% Complete</span>" +
                    "</div>" +
                    "</div>";
                break;
            case "complete":
                result += '<div class="progress">' +
                    '<div class="progress-bar progress-bar-success" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" style="width: 100%">' +
                    '<span class="sr-only">100% Complete</span>' +
                    '</div>' +
                    '</div>';
                break;
            case "fail":
                result += '<div class="progress">' +
                    '<div class="progress-bar progress-bar-danger" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" style="width: 50%">' +
                    '<span class="sr-only">50% Complete (danger)</span>' +
                    '</div>' +
                    '</div>';
                break;
            default:
                result = "";
                break;
        }


        container.append(result);
    },
    Landing: function (Visible) {
        var Preloader = '<div class="preloaderModal" id="preloader" style="display: none;">' +
            '<span class="cargandoText" style="position:relative;"><strong>Cargando...</strong></span>' +
            '</div>';

        var Modal = false;
        var Content = $('body');

        $.each($('.modal'), function (index, val) {
            if (val.style.display === 'block') {
                Content = $(this);
                Modal = true;
                return false;
            }
        });

        if (Visible) {
            if (Modal) {
                Content.append(Preloader);
                $('.preloaderModal').fadeIn('slow');
            } else {
                $('#preloader').fadeIn('slow');
            }
            $('body').css({ 'overflow': 'hidden' });
        } else {
            $('.preloaderModal').fadeOut('slow');
            $('.preloaderModal').remove();
            $('#preloader').fadeOut('slow');
            $('body').css({ 'overflow': 'visible' });

            // if(Modal){
            //     $('.preloaderModal').fadeOut('slow');
            //     $('.preloaderModal').remove();
            // }else{
            //     $('#preloader').fadeOut('slow');
            // }

        }
    },
    GetPermissionForDesktopAlert: function () {
        if (typeof Notification === 'undefined') {
            Helpers.Alertas(true, "Este navegador no tiene soporte para notificaciones de escritorio");
            return;
        }

        if (Notification.permission !== "granted") {
            Notification.requestPermission();
        }
    },
    DesktopAlert: function (Notificacion, link, id) {

        // Let's check if the browser supports notifications
        if (!("Notification" in window)) {
            Helpers.Alertas(true, "Este navegador no tiene soporte para notificaciones de escritorio");
            return;
        }

        // Let's check if the user is okay to get some notification
        else if (Notification.permission === "granted") {
            // If it's okay let's create a notification

            var notification = new Notification("Nuevas notificaciones!", { icon: "/Content/dist/img/mapco-logo50x100.png", body: Notificacion });
            if (link !== "") {
                notification.onclick = function () {
                    window.open(link);
                };
            }

            //notification.onshow = function () {
            //    setTimeout(notification.close, 10000);
            //}

            //setTimeout(function () { notification.close }, 1);
        }

        // Otherwise, we need to ask the user for permission
        // Note, Chrome does not implement the permission static property
        // So we have to check for NOT 'denied' instead of 'default'
        else if (Notification.permission !== 'granted') {
            Notification.requestPermission(function (permission) {

                // Whatever the user answers, we make sure we store the information
                if (!('permission' in Notification)) {
                    Notification.permission = permission;
                }

                // If the user is okay, let's create a notification
                if (permission === "granted") {

                    var notification = new Notification("Nueva notificacion!", { icon: "/Content/dist/img/mapco-logo50x100.png", body: Notificacion });


                    if (link !== "") {
                        notification.onclick = function () {
                            window.open(link);
                        };
                    }
                }
            });
        }

        // At last, if the user already denied any notification, and you 
        // want to be respectful there is no need to bother him any more.
    },
    InactivityNotify: function () {

        var idleTime = 0;
        var activeTime = 0;
        var warningFlag = 0;
        var loginTime = new Date();
        var logoutTime = loginTime;
        setInterval(function checkIdle() {
            idleTime = idleTime + 1;
            activeTime + activeTime + 1;
            if (idleTime === 10) {
                Helpers.DesktopAlert("has estado inactivo por 10 minutos, entra a la pantalla para no perder la sesion", "");
                Helpers.PlaySound(true);
                //alert("You've been inactive for 10 \n minutes, are you still there ?\nYou logged in at " + loginTime);
                warningFlag = 1;
            }
            if ((idleTime === 15) && (warningFlag == 1)) {
                Helpers.DesktopAlert("se ha cerrado la sesion por inactividad", "");
                Helpers.PlaySound(true);
                //alert("You've been logged out due to inactivity for 15 \n minutes? \nYou logged out at " + logoutTime);
                Helpers.redirectLogin();
            }
            window.onload = resetTimer;
            document.onmousemove = resetTimer;
            document.onkeypress = resetTimer;
        }, 1 * 60 * 1000);

        function resetTimer() {
            idleTime = 0;
        }
    },
    PlaySound: function (play) {

        var snd = new Audio("/SoundEffects/242855__plasterbrain__friend-request.ogg"); // buffers automatically when created
        if (play === true) {
            snd.play();
        }
    },
    Reportes: function (url, type, parametros, blank) {
        var link = document.createElement('a');
        link.href = url + "?type=" + type;
        var newParametros = "";
        for (var i in parametros) {
            newParametros += "&" + parametros[i].Nombre + "=" + parametros[i].Valor
        }
        link.href += newParametros;
        if (blank)
            link.target = "_blank"

        link.click();
    },
    ReportesEfos: function (url, type, parametros, blank) {
        var link = document.createElement('a');
        link.href = url + "?type=" + type;
        link.href += parametros;
        if (blank)
            link.target = "_blank"

        link.click();
    },
    DownloadFile: function (url, parametros, blank) {
        var link = document.createElement('a');
        var newParametros = url;
        for (var i in parametros) {
            if (parseInt(i) === 0)
                newParametros += "?" + parametros[i].Nombre + "=" + parametros[i].Valor
            else
                newParametros += "&" + parametros[i].Nombre + "=" + parametros[i].Valor
        }
        link.href += newParametros;
        if (blank)
            link.target = "_blank"

        link.click();
    },
    GetCombo: function (Controller, Action, Combo, Selected, Disable = false, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';

        //Helpers.Landing(true);
        //Calle get method
        $.getJSON("/" + Controller + "/" + Action + "", function (Data) {

            //Check if data is ok
            if (Data.Error === true) {
                //Helpers.Landing(false);
                Helpers.Alertas(Data.Error, Data.Mensaje);
                return false;
            }

            //fill Combo
            $(Combo).empty();
            var $option = $('<option>');
            $option.val(-1);
            $option.html('--Cargando--');
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');

            if (Data.Data.length === 1) {
                var $option = $('<option ' + SelectDefault + '>');
                $option.val(Data.Data[0].Value);
                $option.html(Data.Data[0].Display);
                $(Combo).append($option);
                $(Combo).trigger('chosen:updated');
            } else {
                $.each(Data.Data, function (i, Data) {
                    var $option = $('<option>');
                    $option.val(Data.Value);
                    $option.html(Data.Display);
                    $(Combo).append($option);
                });
                $(Combo).trigger('chosen:updated');

                if (typeof Selected === "undefined" || Selected === null) {
                    $(Combo).val(-1).trigger('chosen:updated');
                } else {
                    $(Combo).val(Selected).trigger('chosen:updated');
                }
            }

            $('' + Combo + ' option[value="-1"]').text('--Seleccione--');
            $(Combo).trigger('chosen:updated');

            $(Combo).chosen().change();
            $('.chosen-container').css({ 'width': '100%' });
            //Helpers.Landing(false);
            if (Disable)
                Helpers.EnableDisableChosen(Combo, false);

        }).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    GetComboWithParams: function (Controller, Action, Combo, Params, Selected, Disable = false, AutoSelect = true) {

        var SelectDefault = AutoSelect == true ? 'selected' : '';
        //Helpers.Landing(true);
        //Calle get method
        $.getJSON("/" + Controller + "/" + Action + "", JSON.parse(Params), function (Data) {
            //Check if data is ok
            if (Data.Error === true) {
                //Helpers.Landing(false);
                Helpers.Alertas(Data.Error, Data.Mensaje);
                return false;
            }

            //fill Combo
            $(Combo).empty();
            var $option = $('<option>');
            $option.val(-1);
            $option.html('--Cargando--');
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');

            if (Data.Data.length === 1) {
                var $option = $('<option ' + SelectDefault + '>');
                $option.val(Data.Data[0].Value);
                $option.html(Data.Data[0].Display);
                $(Combo).append($option);
                $(Combo).trigger('chosen:updated');
            } else {
                $.each(Data.Data, function (i, Data) {
                    var $option = $('<option>');
                    $option.val(Data.Value);
                    $option.html(Data.Display);
                    $(Combo).append($option);
                });
                $(Combo).trigger('chosen:updated');

                if (typeof Selected === "undefined" || Selected === null) {
                    $(Combo).val(-1).trigger('chosen:updated');
                } else {
                    $(Combo).val(Selected).trigger('chosen:updated');
                }
            }

            $('' + Combo + ' option[value="-1"]').text('--Seleccione--');
            $(Combo).trigger('chosen:updated');

            $(Combo).chosen().change();
            $('.chosen-container').css({ 'width': '100%' });
            //Helpers.Landing(false);
            if (Disable)
                Helpers.EnableDisableChosen(Combo, false);

        }, JSON).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    GetComboExterno: function (Controller, Action, Combo, Selected, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';
        //Helpers.Landing(true);
        //Calle get method
        $.getJSON("/" + Controller + "/" + Action + "", function (Data) {

            //Check if data is ok
            if (Data.Error === true) {
                //Helpers.Landing(false);
                Helpers.Alertas(Data.Error, Data.Mensaje);
                return false;
            }

            //fill Combo
            $(Combo).empty();
            var $option = $('<option>');
            $option.val(-1);
            $option.html('--Cargando--');
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');

            if (Data.Data.length === 1) {
                var $option = $('<option ' + SelectDefault + '>');
                $option.val(Data.Data[0].Value);
                $option.html(Data.Data[0].Display);
                $(Combo).append($option);
                $(Combo).trigger('chosen:updated');
                $(Combo).chosen().change();
            } else {
                $.each(Data.Data, function (i, Data) {
                    var $option = $('<option>');
                    $option.val(Data.Value);
                    $option.html(Data.Display);
                    $(Combo).append($option);
                });
                $(Combo).trigger('chosen:updated');

                if (typeof Selected === "undefined" || Selected === null) {
                    $(Combo).val(-1).trigger('chosen:updated');
                    $(Combo).chosen().change();
                } else {
                    $(Combo).val(Selected).trigger('chosen:updated');
                    $(Combo).chosen().change();
                }
            }

            $('' + Combo + ' option[value="-1"]').text('--Seleccione--');
            $(Combo).trigger('chosen:updated');

            $(Combo).chosen().change();
            $('.chosen-container').css({ 'width': '100%' });
            //Helpers.Landing(false);

        }).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    GetComboCascada: function (Controller, Action, Combo, Value, Selected, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';
        //Helpers.Landing(true);
        //Calle get method
        $.getJSON("/" + Controller + "/" + Action + "", { Id: Value }, function (Data) {

            //Check if Data is ok
            if (Data.Error === true) {
                //Helpers.Landing(false);
                Helpers.Alertas(Data.Error, Data.Mensaje);
                return false;
            }

            //fill Combo
            $(Combo).empty();
            var $option = $('<option  selected>');
            $option.val(-1);
            $option.html('--Cargando--');
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');

            if (Data.Data.length === 1) {
                var $option = $('<option ' + SelectDefault + '>');
                $option.val(Data.Data[0].Value);
                $option.html(Data.Data[0].Display);
                $(Combo).append($option);
                $(Combo).trigger('chosen:updated');
                $(Combo).chosen().change();
            } else {
                $.each(Data.Data, function (i, Data) {
                    var $option = $('<option>');
                    $option.val(Data.Value);
                    $option.html(Data.Display);
                    $(Combo).append($option);
                });
                $(Combo).trigger('chosen:updated');

                if (typeof Selected === "undefined" || Selected === null) {
                    $(Combo).val(-1).trigger('chosen:updated');
                    $(Combo).chosen().change();
                } else {
                    $(Combo).val(Selected).trigger('chosen:updated');
                    $(Combo).chosen().change();
                }
            }

            $('' + Combo + ' option[value="-1"]').text('--Seleccione--');
            $(Combo).trigger('chosen:updated');

            $(Combo).chosen().change();
            $('.chosen-container').css({ 'width': '100%' });
            //Helpers.Landing(false);

        }).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    GetComboCascadaExterno: function (Controller, Action, Combo, Value, Selected, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';
        //Helpers.Landing(true);
        //Calle get method
        $.getJSON("/" + Controller + "/" + Action + "", { Id: Value }, function (Data) {

            //Check if Data is ok
            if (Data.Error === true) {
                //Helpers.Landing(false);
                Helpers.Alertas(Data.Error, Data.Mensaje);
                return false;
            }

            //fill Combo
            $(Combo).empty();
            var $option = $('<option  selected>');
            $option.val(-1);
            $option.html('--Cargando--');
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');

            if (Data.Data.length === 1) {
                var $option = $('<option ' + SelectDefault + '>');
                $option.val(Data.Data[0].Value);
                $option.html(Data.Data[0].Display);
                $(Combo).append($option);
                $(Combo).trigger('chosen:updated');
                $(Combo).chosen().change();
            } else {
                $.each(Data.Data, function (i, Data) {
                    var $option = $('<option>');
                    $option.val(Data.Value);
                    $option.html(Data.Display);
                    $(Combo).append($option);
                });
                $(Combo).trigger('chosen:updated');
                if (typeof Selected === "undefined" || Selected === null) {
                    $(Combo).val(-1).trigger('chosen:updated');
                    $(Combo).chosen().change();
                } else {
                    $(Combo).val(Selected).trigger('chosen:updated');
                    $(Combo).chosen().change();
                }
            }

            $('' + Combo + ' option[value="-1"]').text('--Seleccione--');
            $(Combo).trigger('chosen:updated');

            $(Combo).chosen().change();
            $('.chosen-container').css({ 'width': '100%' });
            //Helpers.Landing(false);

        }).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    GetMultiselect: function (Controller, Action, Combo, SaveInStorage = false, todos = true, Selected = null, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';
        //Helpers.Landing(true);
        //Calle get method
        $.getJSON("/" + Controller + "/" + Action + "", function (Data) {

            //Check if Data is ok
            if (Data.Error === true) {
                //Helpers.Landing(false);
                Helpers.Alertas(Data.Error, Data.Mensaje);
                return false;
            }

            //fill Combo
            $(Combo).empty();
            var $option = $('<option ' + SelectDefault + '>');
            $option.val(-1);
            $option.html('--Cargando--');
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');

            $.each(Data.Data, function (i, Data) {
                var $option = $('<option>');
                $option.val(Data.Value);
                $option.html(Data.Display);
                $(Combo).append($option);
            });
            $(Combo).trigger('chosen:updated');
            if (SaveInStorage) {
                //localStorage.clear();

                if (localStorage.getItem('ListIdSucursal') === null)
                    localStorage.setItem('ListIdSucursal', JSON.stringify(Data.Data));

                else {
                    var ListIdSucursalCompare = JSON.parse(localStorage.getItem('ListIdSucursal'));
                    if (JSON.stringify(ListIdSucursalCompare) !== JSON.stringify(Data.Data))
                        localStorage.setItem('ListIdSucursal', JSON.stringify(Data.Data));
                }
            }

            if (typeof Selected === "undefined" || Selected === null) {
                $(Combo).val(-1).trigger('chosen:updated');
                $(Combo).chosen().change();
            } else {
                $(Combo).val(Selected).trigger('chosen:updated');
                $(Combo).chosen().change();
            }

            let firsttext = todos == true ? "--Todos--" : "--Seleccione--";
            $('' + Combo + ' option[value="-1"]').text(firsttext);
            $(Combo).trigger('chosen:updated');

            $(Combo).chosen().change();
            $('.chosen-container').css({ 'width': '100%' });
            //Helpers.Landing(false);

        }).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    GetMultiselectWithParams: function (Controller, Action, Combo, Params, SaveInStorage = false, todos = true, Selected = null, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';
        //Helpers.Landing(true);
        //Calle get method
        $.getJSON("/" + Controller + "/" + Action + "", JSON.parse(Params), function (Data) {

            //Check if Data is ok
            if (Data.Error === true) {
                //Helpers.Landing(false);
                Helpers.Alertas(Data.Error, Data.Mensaje);
                return false;
            }

            //fill Combo
            $(Combo).empty();
            var $option = $('<option ' + SelectDefault + '>');
            $option.val(-1);
            $option.html('--Cargando--');
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');

            $.each(Data.Data, function (i, Data) {
                var $option = $('<option>');
                $option.val(Data.Value);
                $option.html(Data.Display);
                $(Combo).append($option);
            });
            $(Combo).trigger('chosen:updated');
            if (SaveInStorage) {
                //localStorage.clear();

                if (localStorage.getItem('ListIdSucursal') === null)
                    localStorage.setItem('ListIdSucursal', JSON.stringify(Data.Data));

                else {
                    var ListIdSucursalCompare = JSON.parse(localStorage.getItem('ListIdSucursal'));
                    if (JSON.stringify(ListIdSucursalCompare) !== JSON.stringify(Data.Data))
                        localStorage.setItem('ListIdSucursal', JSON.stringify(Data.Data));
                }
            }

            if (typeof Selected === "undefined" || Selected === null) {
                $(Combo).val(-1).trigger('chosen:updated');
                $(Combo).chosen().change();
            } else {
                $(Combo).val(Selected).trigger('chosen:updated');
                $(Combo).chosen().change();
            }

            let firsttext = todos == true ? "--Todos--" : "--Seleccione--";
            $('' + Combo + ' option[value="-1"]').text(firsttext);
            $(Combo).trigger('chosen:updated');

            $(Combo).chosen().change();
            $('.chosen-container').css({ 'width': '100%' });
            //Helpers.Landing(false);

        }).fail(function (err) { Helpers.ErrorFunction(err) });
    },

    GetMultiselectCascada: function (Controller, Action, Combo, value, selected, todos = true, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';
        //Helpers.Landing(true);
        //Calle get method
        $.getJSON("/" + Controller + "/" + Action + "", { Id: value }, function (Data) {

            //Check if Data is ok
            if (Data.Error === true) {
                //Helpers.Landing(false);
                Helpers.Alertas(Data.Error, Data.Mensaje);
                return false;
            }

            //fill Combo
            $(Combo).empty();
            var $option = $('<option  selected>');
            $option.val(-1);
            $option.html('--Cargando--');
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');

            $.each(Data.Data, function (i, Data) {
                var $option = $('<option ' + SelectDefault + '>');
                $option.val(Data.Value);
                $option.html(Data.Display);
                $(Combo).append($option);
            });
            $(Combo).trigger('chosen:updated');

            if (typeof selected === "undefined" || selected === null) {
                $(Combo).val(-1).trigger('chosen:updated');
                $(Combo).chosen().change();
            } else {
                $(Combo).val(selected).trigger('chosen:updated');
                $(Combo).chosen().change();
            }

            let firsttext = todos == true ? "--Todos--" : "--Seleccione--";
            $('' + Combo + ' option[value="-1"]').text(firsttext);
            $(Combo).trigger('chosen:updated');

            $(Combo).chosen().change();
            $('.chosen-container').css({ 'width': '100%' });
            //Helpers.Landing(false);

        }).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    FillCombo: function (Combo, Data, Selected = null, Disable = false, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';

        //Check if data is ok
        if (Data.Error === true) {
            //Helpers.Landing(false);
            Helpers.Alertas(Data.Error, Data.Mensaje);
            return false;
        }

        //fill Combo
        $(Combo).empty();
        var $option = $('<option>');
        $option.val(-1);
        $option.html('--Cargando--');
        $(Combo).append($option);
        $(Combo).trigger('chosen:updated');

        if (Data.Data.length === 1) {
            var $option = $('<option ' + SelectDefault + '>');
            $option.val(Data.Data[0].Value);
            $option.html(Data.Data[0].Display);
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');
        } else {
            $.each(Data.Data, function (i, Data) {
                var $option = $('<option>');
                $option.val(Data.Value);
                $option.html(Data.Display);
                $(Combo).append($option);
            });
            $(Combo).trigger('chosen:updated');

            if (typeof Selected === "undefined" || Selected === null) {
                $(Combo).val(-1).trigger('chosen:updated');
            } else {
                $(Combo).val(Selected).trigger('chosen:updated');
            }
        }

        $('' + Combo + ' option[value="-1"]').text('--Seleccione--');
        $(Combo).trigger('chosen:updated');

        $(Combo).chosen().change();
        $('.chosen-container').css({ 'width': '100%' });
        //Helpers.Landing(false);
        if (Disable)
            Helpers.EnableDisableChosen(Combo, false);
    },
    FillComboManual: async function (Combo, Data, Selected = null, Disable = false, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';

        //fill Combo
        $(Combo).empty();
        var $option = $('<option>');
        $option.val(-1);
        $option.html('--Cargando--');
        $(Combo).append($option);
        $(Combo).trigger('chosen:updated');

        if (Data.length === 1) {
            var $option = $('<option ' + SelectDefault + '>');
            $option.val(Data[0].Value);
            $option.html(Data[0].Display);
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');
        } else {
            $.each(Data, function (i, Data) {
                var $option = $('<option>');
                $option.val(Data.Value);
                $option.html(Data.Display);
                $(Combo).append($option);
            });
            $(Combo).trigger('chosen:updated');

            if (typeof Selected === "undefined" || Selected === null) {
                $(Combo).val(-1).trigger('chosen:updated');
            } else {
                $(Combo).val(Selected).trigger('chosen:updated');
            }
        }

        $('' + Combo + ' option[value="-1"]').text('--Seleccione--');
        $(Combo).trigger('chosen:updated');

        $(Combo).chosen().change();
        $('.chosen-container').css({ 'width': '100%' });
        //Helpers.Landing(false);
        if (Disable)
            Helpers.EnableDisableChosen(Combo, false);
    },
    //Add or Remove default item from Select list
    ARDefaultOption: function (Select) {

        var defaultOption = $(Select);
        var array = $(Select).siblings('.chosen-container-multi').children('.chosen-choices').children('.search-choice').children('span');
        if (array.text().includes('--Todos--') || array.text().includes('--Seleccione--'))
            if (array.last().text() === '--Todos--' || array.last().text() === '--Seleccione--') {
                $('' + Select + ' option').prop("selected", false);
                $('' + Select + ' option[value="-1"]').prop("selected", true);
                $(Select).trigger('chosen:updated');
                return false;
            } else {
                $('' + Select + ' option[value="-1"]').prop("selected", false);
                $(Select).trigger('chosen:updated');
                return false;
            }
        if (array.length === 1) {
            setTimeout(function () {
                array = $(Select).siblings('.chosen-container-multi').children('.chosen-choices').children('.search-choice').children('span');
                if (array.length < 1) {
                    $('' + Select + ' option[value="-1"]').prop("selected", true);
                    $(Select).trigger('chosen:updated');
                    return false;
                }
            }, 200);
        }
    },
    SelectUnselectAllOptions: function (Combo, Selected) {
        $('' + Combo + ' option').prop('selected', Selected).trigger('chosen:updated');
        $('' + Combo + ' option[value=-1]').prop('selected', !Selected).trigger('chosen:updated');
    },
    ClearCombo: function (Combo) {
        $(Combo).empty();
        var $option = $('<option  selected>');
        $option.val(-1);
        $option.html('--Seleccione--');
        $(Combo).append($option);
        $(Combo).trigger('chosen:updated');
    },
    EnableDisableChosen: function (Combo, Enabled) {
        if (!Enabled) {
            //to disable
            // if ($(Combo).is(':disabled'))
            //     return;

            //$(Combo).attr('disabled',true);
            $(Combo).parent().find('.chosen-container').css({ 'pointer-events': 'none', 'opacity': 0.5 }).addClass('chosen-disabled').trigger('chosen:updated');
        }
        else {
            // if (!$(Combo).is(':disabled'))
            //     return;

            //to enable
            //$(Combo).attr('disabled', false);
            $(Combo).parent().find('.chosen-container').css({ 'pointer-events': '', 'opacity': 1 }).removeClass('chosen-disabled').trigger('chosen:updated');
        }
    },
    CheckUncheckAll: function (Check) {
        var Checked = $(Check).is(':checked');
        if (Checked) {
            $('.chkSelected').prop('checked', true);
        } else {
            $('.chkSelected').prop('checked', false);
        }
    },
    UseValidator: function () {
        $('form').each(function (i, f) {
            var $form = $(f);
            $form.removeData('validator');
            $form.removeData('unobtrusiveValidation');
            $.validator.unobtrusive.parse($form);
        });
    },
    AddFormToValidate: function (Form) {
        $.validator.unobtrusive.parse(Form);
    },
    ObjectToFormData: function (obj) {
        const formData = new FormData();

        Object.entries(obj).forEach(([key, value]) => {
            formData.append(key, value);
        });

        return formData;
    },
    GetAction: function (Controller, Action, SuccessFunction) {
        $.getJSON("/" + Controller + "/" + Action + "", SuccessFunction).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    GetActionWithParams: function (Controller, Action, Params, SuccessFunction) {
        $.getJSON("/" + Controller + "/" + Action + "", JSON.parse(Params), SuccessFunction, JSON).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    PostAction: function (Controller, Action, SuccessFunction) {
        $.post("/" + Controller + "/" + Action + "", SuccessFunction).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    PostWithParams: function (Controller, Action, Params, SuccessFunction) {
        $.post("/" + Controller + "/" + Action + "", JSON.parse(Params), SuccessFunction).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    PostWithParamsFormData: function (Controller, Action, formData, SuccessFunction) {
        $.ajax({
            url: "/" + Controller + "/" + Action + "",
            type: 'POST',
            data: formData,
            contentType: false,
            processData: false,
            success: function (data) {
                SuccessFunction(data);
            },
            error: function (err) {
                Helpers.ErrorFunction(err);
            }
        });
    },
    PostForm: function (Controller, Action, Form, SuccessFunction) {
        $.post("/" + Controller + "/" + Action + "", $.param($(Form).serializeArray()), SuccessFunction).fail(function (err) { Helpers.ErrorFunction(err) });
    },
    //TOKEN
    GetToken: function () {
        if (localStorage.getItem("_MsWebToken") === null || localStorage.getItem("_MsWebToken") === 'undefined') {
            Helpers.RefreshToken();
            return false;
        }

        var sesion = JSON.parse(localStorage.getItem('_MsWebToken'));
        return sesion.token;

    },
    RefreshToken: function () {
        Helpers.GetAction('Account', 'RefreshToken', Helpers.RefreshTokenSuccess);
    },
    RefreshTokenSuccess: function (Data) {
        if (!Data.Success) {
            //Helpers.Landing(false);
            Helpers.Alertas(Data.Success, Data.Mensaje);
            return false;
        }

        if (localStorage.getItem("_MsWebToken") !== null) {
            localStorage.removeItem("_MsWebToken");
        }
        localStorage.setItem("_MsWebToken", JSON.stringify(Data.Data));
    },
    //END TOKEN
    //AJAX API 
    jQFormToJson: function (Form) {
        var formSerializeArr = $(Form).serializeArray();
        var jsonObj = {};

        jQuery.map(formSerializeArr, function (n, i) {
            jsonObj[n.name] = n.value == "true" ? true : n.value === "false" ? false : n.value;
        });
        return jsonObj;
    },
    APIGetActionWithParams: function (Uri, Headers, Params, SuccessFunction) {
        //Helpers.Landing(true);
        //console.log('ajaxed');
        $.ajax({
            url: Uri,
            type: 'GET',
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: JSON.stringify(Params),
            headers: Headers,
            success: function (data) {
                SuccessFunction(data);
            },
            failure: function (data) {
                //alert("Fail " + data.responseText);
                console.log(data.responseText);
                Helpers.Landing(false);
            }, //End of AJAX failure function  
            error: function (data) {
                Helpers.APIErrorFunction(data, Uri);
            }
        });
    },
    APIPostActionWithParams: function (Uri, Headers, Params, SuccessFunction) {
        //Helpers.Landing(true);
        //console.log('ajaxed');
        $.ajax({
            type: "POST",
            url: Uri,
            data: JSON.stringify(Params),
            headers: Headers,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            success: function (data) {
                SuccessFunction(data);
            }, //End of AJAX Success function  
            failure: function (data) {
                //alert("Fail " + data.responseText);
                console.log(data.responseText);
                Helpers.Landing(false);
            }, //End of AJAX failure function  
            error: function (data) {
                Helpers.APIErrorFunction(data, Uri);
            }
        });
    },
    APIPostActionWithParamsFormData: function (Uri, Headers, formData, SuccessFunction) {
        //Helpers.Landing(true);
        //console.log('ajaxed');
        $.ajax({
            url: Uri,
            type: 'POST',
            headers: Headers,
            data: formData,
            contentType: false,
            processData: false,
            success: function (data) {
                SuccessFunction(data);
            },
            error: function (data) {
                Helpers.APIErrorFunction(data, Uri);
            }
        });

    },

    APIPutActionWithParams: function (Uri, Headers, Params, SuccessFunction) {
        //Helpers.Landing(true);
        $.ajax({
            url: Uri,
            type: 'PUT',
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: JSON.stringify(Params),
            headers: Headers,
            success: function (data) {
                SuccessFunction(data);
            },
            failure: function (data) {
                //alert("Fail " + data.responseText);
                console.log(data.responseText);
                Helpers.Landing(false);
            }, //End of AJAX failure function  
            error: function (data) {
                Helpers.APIErrorFunction(data, Uri);
            }
        });
    },
    APIPutActionWithParamsFormData: function (Uri, Headers, formData, SuccessFunction) {
        //Helpers.Landing(true);
        //console.log('ajaxed');
        $.ajax({
            url: Uri,
            type: 'PUT',
            headers: Headers,
            data: formData,
            contentType: false,
            processData: false,
            success: function (data) {
                SuccessFunction(data);
            },
            error: function (data) {
                Helpers.APIErrorFunction(data, Uri);
            }
        });

    },
    APIDeleteActionWithParams: function (Uri, Headers, Params, SuccessFunction) {
        //Helpers.Landing(true);
        $.ajax({
            url: Uri,
            type: 'DELETE',
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: JSON.stringify(Params),
            headers: Headers,
            success: function (data) {
                SuccessFunction(data);
            },
            failure: function (data) {
                //alert("Fail " + data.responseText);
                console.log(data.responseText);
                Helpers.Landing(false);
            }, //End of AJAX failure function  
            error: function (data) {
                Helpers.APIErrorFunction(data, Uri);
            }
        });
    },
    APIErrorFunction: function (data, uri) {
        Helpers.Landing(false);

        if (data.status === 0) {
            uri = uri.substring(0, uri.lastIndexOf('/'));
            Helpers.AlertasAPI(false, "El servicio no esta disponible! " + uri, "Alerta");
            Helpers.Landing(false);
            return false;
        }

        if (data.status === 401) {
            Helpers.RefreshToken();
            Helpers.AlertasAPI(false, "Reintente!", "Alerta");
            Helpers.Landing(false);
            return false;

        }
        if (data.status === 400) {
            if (data.responseJSON.title.toLowerCase().includes('validation'))
                $.each(data.responseJSON.errors, function (i, Data) { Helpers.AlertasAPI(false, Data[0].toString()) });
            Helpers.Landing(false);
            return false;
        }
        if (data.status === 403) {
            Helpers.AlertasAPI(false, "NO TIENE AUTORIZACIÓN PARA REALIZAR ESTA ACCIÓN!", "Alerta");
            Helpers.Landing(false);
            return false;
        }

        Helpers.AlertasAPI(false, "ocurrio un error!", "Alerta");
        Helpers.Landing(false);
        console.log("Error " + data.responseText);
    },
    //END AJAX API
    //COMBOS API   
    APIGetCombo: function (Uri, Headers, Params, Combo, Selected, Multiselect, SelectAll = false, Disable = false, AutoSelect = true) {

        $.ajax({
            url: Uri,
            type: 'GET',
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: JSON.stringify(Params),
            headers: Headers,
            success: function (Data) {
                if (Multiselect)
                    Helpers.APIFillMultiselect(Data, Combo, Selected, SelectAll, Disable = false, AutoSelect);
                else
                    Helpers.APIFillCombo(Data, Combo, Selected, Disable = false, AutoSelect);
            },
            failure: function (Data) {
                alert("Fail " + Data.responseText);

            }, //End of AJAX failure function  
            error: function (data) {
                Helpers.APIErrorFunction(data, Uri);
            }
        });
    },
    APIFillCombo: function (Data, Combo, Selected, Disable = false, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';

        //Helpers.Landing(true);
        //fill Combo
        $(Combo).empty();
        var $option = $('<option>');
        $option.val(-1);
        $option.html('--Cargando--');
        $(Combo).append($option);
        $(Combo).trigger('chosen:updated');

        if (Data.data.length === 1) {
            var $option = $('<option ' + SelectDefault + '>');
            $option.val(Data.data[0].value);
            $option.html(Data.data[0].display);
            $(Combo).append($option);
            $(Combo).trigger('chosen:updated');
        } else {
            $.each(Data.data, function (i, Data) {
                var $option = $('<option>');
                $option.val(Data.value);
                $option.html(Data.display);
                $(Combo).append($option);
            });
            $(Combo).trigger('chosen:updated');

            if (typeof Selected === "undefined" || Selected === null) {
                $(Combo).val(-1).trigger('chosen:updated');
            } else {
                $(Combo).val(Selected).trigger('chosen:updated');
            }
        }

        $('' + Combo + ' option[value="-1"]').text('--Seleccione--');
        $(Combo).trigger('chosen:updated');

        $(Combo).chosen().change();
        $('.chosen-container').css({ 'width': '100%' });
        //Helpers.Landing(false);
        if (Disable)
            Helpers.EnableDisableChosen(Combo, false);
    },
    APIFillMultiselect: function (Data, Combo, Selected, SelectAll, Disable = false, AutoSelect = true) {
        var SelectDefault = AutoSelect == true ? 'selected' : '';
        //Helpers.Landing(true);
        //fill Combo
        $(Combo).empty();
        var $option = $('<option ' + SelectDefault + '>');
        $option.val(-1);
        $option.html('--Cargando--');
        $(Combo).append($option);
        $(Combo).trigger('chosen:updated');

        $.each(Data.data, function (i, Data) {
            var $option = $('<option>');
            $option.val(Data.value);
            $option.html(Data.display);
            $(Combo).append($option);
        });
        $(Combo).trigger('chosen:updated');

        if (typeof Selected === "undefined" || Selected === null) {
            $(Combo).val(-1).trigger('chosen:updated');
        } else {
            $(Combo).val(Selected).trigger('chosen:updated');
            $(Combo).chosen().change();
        }

        $('' + Combo + ' option[value="-1"]').text('--Seleccione--');
        $(Combo).trigger('chosen:updated');

        $(Combo).chosen().change();
        $('.chosen-container').css({ 'width': '100%' });
        //Helpers.Landing(false);

        if (SelectAll) {
            Helpers.SelectUnselectAllOptions(Combo, true);
        }
        if (Disable)
            Helpers.EnableDisableChosen(Combo, false);
    },
    APIClearCombo: function (Combo) {
        $(Combo).empty();
        var $option = $('<option  selected>');
        $option.val(-1);
        $option.html('--Seleccione--');
        $(Combo).append($option);
        $(Combo).trigger('chosen:updated');
    },
    APIARDefaultOption: function (Select) {

        var defaultOption = $(Select);
        var array = $(Select).siblings('.chosen-container-multi').children('.chosen-choices').children('.search-choice').children('span');
        if (array.text().includes('--Seleccione--'))
            if (array.last().text() === '--Seleccione--') {
                $('' + Select + ' option').prop("selected", false);
                $('' + Select + ' option[value="-1"]').prop("selected", true);
                $(Select).trigger('chosen:updated');
                return false;
            } else {
                $('' + Select + ' option[value="-1"]').prop("selected", false);
                $(Select).trigger('chosen:updated');
                return false;
            }
        if (array.length === 1) {
            setTimeout(function () {
                array = $(Select).siblings('.chosen-container-multi').children('.chosen-choices').children('.search-choice').children('span');
                if (array.length < 1) {
                    $('' + Select + ' option[value="-1"]').prop("selected", true);
                    $(Select).trigger('chosen:updated');
                    return false;
                }
            }, 200);
        }
    },
    APIGetFileIFrameWithParams: function (Uri, Headers, Params, iframe = null, IsDownload = false, fileNameD = 'FileDownloaded.pdf') {
        $.ajax({
            url: Uri,
            type: "GET",
            contentType: "application/json; charset=utf-8",
            dataType: "binary", // No esperamos JSON, sino un archivo
            data: Params, // Pasamos los parámetros
            headers: Headers, // Enviamos los headers personalizados
            xhrFields: {
                responseType: "blob" // Indica que la respuesta es un archivo
            },
            success: function (blob, status, xhr) {
                var contentType = xhr.getResponseHeader("Content-Type"); // Obtenemos el tipo de archivo

                fileNameD = fileNameD == '' ? 'FileDownloaded.pdf' : fileNameD;
                var fileName = fileNameD; // Nombre por defecto

                // Intentar obtener el nombre del archivo desde los headers (si existe)
                var contentDisposition = xhr.getResponseHeader("Content-Disposition");
                if (contentDisposition) {
                    var matches = contentDisposition.match(/filename="(.+)"/);
                    if (matches && matches.length > 1) {
                        fileName = matches[1];
                    }
                }

                var url = URL.createObjectURL(blob);

                if (IsDownload) {
                    // Descarga el archivo
                    var a = document.createElement("a");
                    a.href = url;
                    a.download = fileName;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                } else if (iframe) {
                    // Previsualizar en un iframe si se especifica
                    $(iframe).attr("src", url);
                } else {
                    // Previsualizar en una nueva pestaña si no se proporciona un iframe
                    var newTab = window.open();
                    newTab.document.write(`<iframe src="${url}" width="100%" height="100%" style="border: none;"></iframe>`);
                }
            },
            error: function (data) {
                console.error("Error al obtener el archivo:", data);
            }
        });
    },
    //END COMBOS API
    ErrorFunction: function (err) {
        if (err.status !== 0) {
            Helpers.VerifySession('Account', 'VerifySession');
        } else {
            Helpers.Alertas(false, "Se perdio el enlace");
            Helpers.Landing(false);
        }
    },
    ChangeTab: function () {
        var activeLi = $(this).closest('ul').find('li.active').attr('id');
        var clickedLi = $(this).attr('id');

        var activeTab = activeLi.substring(2);
        var clickedTab = clickedLi.substring(2);

        $('#' + activeLi + '').removeClass('active');
        $('#' + clickedLi + '').addClass('active');
        $('#' + activeTab + '').removeClass('active');
        $('#' + clickedTab + '').addClass('active');
    },
    ChangeTabCustom: function (PrevLi, PrevTab, NextLi, NextTab) {
        $('#' + PrevLi + '').removeClass('active');
        $('#' + NextLi + '').addClass('active');
        $('#' + PrevTab + '').removeClass('active');
        $('#' + NextTab + '').addClass('active');
    },
    NextTab: function (Element) {
        var tab = $('.tab.active').attr('id');

        var nextTab = $('#' + tab).next('.tab').attr('id');
        $('#' + nextTab + ' a').click();
    },
    PrevTab: function (Element) {
        var tab = $('.tab.active').attr('id');

        var nextTab = $('#' + tab).prev('.tab').attr('id');
        $('#' + nextTab + ' a').click();
    },
    ScrollTo: function (Element) {
        $('html,body').animate({
            scrollTop: $(Element).offset().top
        },
            'slow');
    },
    CreateFileUpload: function (IdArchivo) {
        if (typeof $('#' + IdArchivo + '.divSelector') !== 'undefined')
            $('#' + IdArchivo + '.divSelector').remove();

        $('body').append('<div class="divSelector" id="' + IdArchivo + '" style="display:none"></div>');
        var Content = '<input type="file" class="fileSelector" id="' + IdArchivo + '">';
        $('#' + IdArchivo + '.divSelector').html('');
        $('#' + IdArchivo + '.divSelector').append(Content);
        $('#' + IdArchivo + '.fileSelector').click();
    },
    FileOpener: function (url, Ext, parametros, blank) {
        var link = document.createElement('a');
        link.href = url + "?";
        var newParametros = "";

        for (var i in parametros) {
            newParametros += parametros[i].Name + "=" + parametros[i].Value + "&";
        }

        link.href += newParametros + "Ext=" + Ext;

        if (blank)
            link.target = "_blank"

        link.click();
    },
    SetUpdateAlert: function (option) {
        switch (option) {
            case 1:
                if (localStorage.getItem("UpdateAlert") === null) {
                    localStorage.removeItem("UpdateAlert");
                    var Params = new Object();
                    Params.Update = true;
                    Params.Acepted = false;
                    Params.FirstTime = true;

                    var jsonParams = JSON.stringify(Params);

                    localStorage.setItem('UpdateAlert', jsonParams);
                }
                break;
            case 2:
                localStorage.removeItem("UpdateAlert");

                var Params = new Object();
                Params.Update = true;
                Params.Acepted = true;
                Params.FirstTime = false;

                var jsonParams = JSON.stringify(Params);

                localStorage.setItem('UpdateAlert', jsonParams);
                break;
            default:
                // statements_def
                break;
        }
    },
    //el primer parametro recibe la hora que se realizara la actualizacion y el segundo marca si aplica horario de verano en sinaloa
    ShowUpdateAlert: function (Hora, HorarioVerano) {
        if (localStorage.getItem("UpdateAlert") === null) {
            return false;
        }

        var UpdateAlert = JSON.parse(localStorage.getItem('UpdateAlert') || {});
        if (UpdateAlert.Update == true && UpdateAlert.Acepted == false) {
            var HoraSon = Hora;
            var HoraSin = Hora;
            if (HorarioVerano)
                HoraSin = Hora + 1;

            $('#HoraUpdate').html('Sonora ' + HoraSon + ':00 Sinaloa ' + HoraSin + ':00');
            $('#ModalAvisoActualizacion').modal({
                //backdrop: 'static',
                keyboard: true
            }, 'show');
        }
    },
    GenerateRandomColor: function () {
        var letters = '0123456789ABCDEF'.split('');
        var color = '#';
        for (var i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    },
    //Crea un grafico en base a una fuente de datos proporcionada en conjunto de los ejes a graficar.
    DynamicChart: function (Data, Labels, Type, Name, ChartTitle, XLabel, XLabelXtra, YData) {
        //-------------
        //- LINE CHART -
        //-------------
        var Container = Name + 'Container';
        $(Name).remove();
        $(Container).html('');
        $(Container).append('<canvas id="' + Name.replace('#', '') + '"></canvas>');
        var ChartCanvas = $(Name).get(0);

        if (Data[0].length > 0) {
            var datasets = [];
            var options = [];
            var LabelsList = [];
            $.each(Data, function (index, DS) {
                var Datos = [];

                for (var Filas = 0; Filas <= DS.length - 1; Filas++) {
                    var Label = DS[Filas][Labels[XLabel].Column];
                    LabelsList.push(Label);
                    Datos.push(DS[Filas][Labels[YData].Column]);
                }

                var DSLabel = '';
                if (Data.length >= 1) {
                    DSLabel = XLabelXtra !== null ? Labels[XLabelXtra].Column.replace(/\_/g, ' ') : ChartTitle;
                } else {
                    DSLabel = ChartTitle;
                }

                datasets.push({
                    label: DSLabel,
                    data: Datos,
                    fill: false,
                    borderColor: Helpers.GenerateRandomColor(),
                    backgroundColor: Helpers.GenerateRandomColor(),
                    lineTension: 0.1
                });
            });

            ChartCanvas.fillStyle = 'white';
            if (Type == 'pie') {
                new Chart(ChartCanvas, {
                    type: "" + Type + "",
                    data: {
                        labels: LabelsList,
                        datasets: datasets
                    },
                    options: {
                        legend: {
                            display: true,
                            position: 'bottom',
                        },
                        responsive: true,
                        title: {
                            display: true,
                            text: ChartTitle
                        }
                    }
                });
            } else {
                new Chart(ChartCanvas, {
                    type: "" + Type + "",
                    data: {
                        labels: LabelsList,
                        datasets: datasets
                    },
                    options: {
                        scaleShowValues: true,
                        scales: {
                            yAxes: [{
                                ticks: {
                                    beginAtZero: false
                                }
                            }],
                            xAxes: [{
                                ticks: {
                                    stepSize: 1,
                                    min: 0,
                                    autoSkip: false
                                }
                            }]
                        },
                        legend: {
                            display: true,
                            position: 'bottom',
                        },
                        responsive: true,
                        title: {
                            display: true,
                            text: ChartTitle
                        }
                    }
                });
            }


            $(Container).append(btnExportChart);

        } else {
            var ctx = ChartCanvas.getContext("2d");
            ctx.font = "20px Arial";
            ctx.fillText("Sin Coincidencias", 10, 50);
        }
    },
    DynamicChartBar: function (Data, CanvaChart, TieneColores = false) {
        //"Data": [
        //    {
        //        "xValue": "Ejemplo de xValor ",
        //        "yValueList": [
        //            { "yValueTitle": "X","yValue": 7,"gColor": "#22B14BFF"},
        //            { "yValueTitle": "Y","yValue": 7,"gColor": "#22B14BFF"},
        //            { "yValueTitle": "Z","yValue": 7,"gColor": "#22B14BFF"}
        //        ]
        //    }
        //]
        $(CanvaChart).remove();
        const Values = Data;
        var myBarChartCanvas = $(CanvaChart).get(0).getContext("2d");
        const labels = Values.map(p => p.xValue);
        const tiposUnicos = [...new Set(Values.flatMap(p => p.yValueList.map(r => r.yValueTitle)))];

        const coloresPorTipo = {};
        for (const xValue of Values) {
            for (const yValueObject of xValue.yValueList) {
                if (!coloresPorTipo[yValueObject.yValueTitle]) {
                    coloresPorTipo[yValueObject.yValueTitle] = TieneColores ? yValueObject.gColor : GenerateRandomColor();
                }
            }
        }
        const datasets = tiposUnicos.map(tipo => ({
            label: tipo,
            data: Values.map(p => {
                const r = p.yValueList.find(x => x.yValueTitle === tipo);
                return r ? r.yValue : 0;
            }),
            backgroundColor: coloresPorTipo[tipo] || '#000000',
            borderRadius: 4
        }));
        new Chart(myBarChartCanvas, {
            type: 'bar',
            data: { labels, datasets },
            options: {
                maintainAspectRatio: true,
                barValueSpacing: 5,
                barThickness: 0.01,
                borderWidth: 10,
                responsive: true,
                scaleShowValues: true,
                scales: {
                    y: {
                        stacked: true,
                        grid: {
                            display: true,
                        },
                    },
                    x: {
                        stacked: true,
                        grid: {
                            display: false,

                        },
                    },
                    xAxes: [
                        {
                            ticks: {
                                autoSkip: false
                            },
                            barThickness: 50, // number (pixels) or 'flex'                        
                        },
                    ], yAxes: [{
                        ticks: {
                            beginAtZero: true
                        }
                    }]
                },
            }
        });
    },
    CanvasToImage: function (Canvas, backgroundColor) {

        var context = document.getElementById(Canvas).getContext('2d');

        var canvas = context.canvas;
        //cache height and width        
        var w = canvas.width;
        var h = canvas.height;

        var data;

        //get the current ImageData for the canvas.
        data = context.getImageData(0, 0, w, h);

        //store the current globalCompositeOperation
        var compositeOperation = context.globalCompositeOperation;

        //set to draw behind current content
        context.globalCompositeOperation = "destination-over";

        //set background color
        context.fillStyle = backgroundColor;

        //draw background / rect on entire canvas
        context.fillRect(0, 0, w, h);

        //get the image data from the canvas
        var imageData = canvas.toDataURL("image/jpeg");

        //clear the canvas
        context.clearRect(0, 0, w, h);

        //restore it with original / cached ImageData
        context.putImageData(data, 0, 0);

        //reset the globalCompositeOperation to what it was
        context.globalCompositeOperation = compositeOperation;

        //return the Base64 encoded data url string
        return imageData;
    },
    DownloadCanvas: function (e) {
        var canvas = $(e).siblings('canvas').attr('id');
        var link = document.createElement('a');
        link.href = Helpers.CanvasToImage(canvas, 'white');
        link.setAttribute('download', canvas + '.png');
        link.target = "_blank"
        link.click();
    },
    //Llena una tabla dinamicamente en base a la fuente de datos
    //cuando se cree un reporte nuevo es necesario agregar la columna conteo
    DynamicTableContent: function (Data, Labels, Container, Paged, White) {

        var TableName = $(Container).children('table').attr('name');
        var Thead = '.th' + TableName;
        var Tbody = '.tb' + TableName;
        var PageSelection = 'page-selection' + TableName;
        var PaginationInfo = 'pagination-info' + TableName;
        $(Thead).html('');
        $(Tbody).html('');
        $(Container).children('.divExportTable').remove();

        //Generamos el Header
        var Class = '';
        if (White)
            Class = 'WhiteTable';
        var row = '<tr>';
        for (var i = 0; i <= Labels.length - 2; i++) {
            row += '<th class="' + Class + ' thSort">' + Labels[i].Column.replace(/\_/g, ' ') + '</th>';
        }
        row += '</tr>';
        $(Thead).append(row);

        //Generamos el body 
        row = '';
        var pageShown = 0;
        var totalRows = 0;
        var maxrecords = 0;
        if (Data != null) {
            if (Data.length > 0) {
                totalRows = typeof Data[0].Conteo === 'undefined' ? 0 : Data[0].Conteo;
                pageShown = 0;

                for (var Filas = 0; Filas <= Data.length - 1; Filas++) {
                    row += '<tr>';
                    for (var Column = 0; Column <= Labels.length - 2; Column++) {
                        row += '<td>' + Data[Filas][Labels[Column].Column] + '</td>';
                    }
                    row += '</tr>';
                }

                $(Container).append(btnExportTable);
            } else {
                row = '<tr class="text-center"><td colspan="' + (Labels.length).toString() + '">Sin Coincidencias</td></tr>';
            }
        } else {
            Helpers.Alertas(Data.Error, Data.Mensaje);
            row = '<tr class="text-center"><td colspan="' + (Labels.length).toString() + '">Sin Coincidencias</td></tr>';
        }
        $(Tbody).append(row);

        //inicializamos el paginado
        if (Paged) {
            //Helpers.BootPageInitialize(PageSelection);
            Helpers.pagedListCustom(maxrecords, totalRows, PageSelection, PaginationInfo, pageShown);
        }
    },
    APIDynamicTableContent: function (Data, Labels, Container, Paged, White) {

        var TableName = $(Container).children('table').attr('name');
        var Thead = '.th' + TableName;
        var Tbody = '.tb' + TableName;
        var PageSelection = 'page-selection' + TableName;
        var PaginationInfo = 'pagination-info' + TableName;

        $(Thead).html('');
        $(Tbody).html('');
        $(Container).children('.divExportTable').remove();

        //Generamos el Header
        var Class = '';
        if (White)
            Class = 'WhiteTable';
        var row = '<tr>';
        for (var i = 0; i <= Labels.length - 2; i++) {
            row += '<th class="' + Class + ' thSort">' + Labels[i].column.replace(/\_/g, ' ') + '</th>';
        }
        row += '</tr>';
        $(Thead).append(row);

        //Generamos el body 
        row = '';
        var pageShown = 0;
        var totalRows = 0;
        var maxrecords = 0;
        if (Data != null) {
            if (Data.length > 0) {
                totalRows = typeof Data[0].conteo === 'undefined' ? 0 : Data[0].conteo;
                pageShown = 0;

                for (var Filas = 0; Filas <= Data.length - 1; Filas++) {
                    row += '<tr>';
                    for (var Column = 0; Column <= Labels.length - 2; Column++) {
                        row += '<td>' + Data[Filas][Labels[Column].column] + '</td>';
                    }
                    row += '</tr>';
                }

                $(Container).append(btnExportTable);
            } else {
                row = '<tr class="text-center"><td colspan="' + (Labels.length).toString() + '">Sin Coincidencias</td></tr>';
            }
        } else {
            Helpers.Alertas(Data.Error, Data.Mensaje);
            row = '<tr class="text-center"><td colspan="' + (Labels.length).toString() + '">Sin Coincidencias</td></tr>';
        }
        $(Tbody).append(row);

        //inicializamos el paginado
        if (Paged) {
            //Helpers.BootPageInitialize(PageSelection);
            Helpers.pagedListCustom(maxrecords, totalRows, PageSelection, PaginationInfo, pageShown);
        }
    },
    APIDynamicTableContentV2: function (Data, TableName, Labels, Container, Paged, White, CreateTable = false) {

        $(Container).html("");

        var Thead = 'th' + TableName;
        var Tbody = 'tb' + TableName;
        var PageSelection = 'page-selection' + TableName;
        var PaginationInfo = 'pagination-info' + TableName;

        if (CreateTable)
            Helpers.GenerateReportContainer(Container, TableName, Thead, Tbody, PageSelection, PaginationInfo);

        Thead = "." + Thead;
        Tbody = "." + Tbody;
        PageSelection = "#" + PageSelection;
        PaginationInfo = "#" + PaginationInfo;

        $(Thead).html('');
        $(Tbody).html('');

        //Generamos el Header
        var Class = '';
        if (White)
            Class = 'WhiteTable';
        var row = '<tr>';
        for (var i = 0; i <= Labels.length - 2; i++) {
            row += '<th class="' + Class + ' thSort">' + Labels[i].column.replace(/\_/g, ' ') + '</th>';
        }
        row += '</tr>';
        $(Thead).append(row);

        //Generamos el body 
        row = '';
        var pageShown = 0;
        var totalRows = 0;
        var maxrecords = 0;
        if (Data != null) {
            if (Data.length > 0) {
                totalRows = typeof Data[0].conteo === 'undefined' ? 0 : Data[0].conteo;
                pageShown = 0;

                for (var Filas = 0; Filas <= Data.length - 1; Filas++) {
                    row += '<tr>';
                    for (var Column = 0; Column <= Labels.length - 2; Column++) {
                        row += '<td>' + Data[Filas][Labels[Column].column] + '</td>';
                    }
                    row += '</tr>';
                }

            } else {
                row = '<tr class="text-center"><td colspan="' + (Labels.length).toString() + '">Sin Coincidencias</td></tr>';
            }
        } else {
            Helpers.Alertas(Data.Error, Data.Mensaje);
            row = '<tr class="text-center"><td colspan="' + (Labels.length).toString() + '">Sin Coincidencias</td></tr>';
        }
        $(Tbody).append(row);

        //inicializamos el paginado
        if (Paged) {
            //Helpers.BootPageInitialize(PageSelection);
            Helpers.pagedListCustom(maxrecords, totalRows, PageSelection, PaginationInfo, pageShown);
        }
    },
    GenerateReportContainer: function (Container, TableName, Thead, Tbody, PageSelection, PaginationInfo) {

        //Get the main container
        var mainContainer = document.querySelector(Container);

        // Create the main container div
        const reportContainer = document.createElement('div');
        reportContainer.className = 'table-responsive';
        mainContainer.appendChild(reportContainer);

        // Create the row for pagination info
        const row1 = document.createElement('div');
        row1.className = 'row';

        const col1 = document.createElement('div');
        col1.className = 'col-lg-12';

        const paginationInfo = document.createElement('div');
        paginationInfo.id = PaginationInfo;
        paginationInfo.className = 'pull-right';

        // Append elements to the first row
        col1.appendChild(paginationInfo);
        row1.appendChild(col1);
        reportContainer.appendChild(row1);

        // Add a line break
        reportContainer.appendChild(document.createElement('br'));

        // Create the table
        const table = document.createElement('table');
        table.className = 'table table-striped table-condensed table-hover';
        table.setAttribute('name', 'Reporte' + TableName);
        //table.name = 'Reporte' + TableName;
        table.id = 'Reporte' + TableName;

        // Create the table head
        const thead = document.createElement('thead');
        thead.className = Thead;
        table.appendChild(thead);

        // Create the table body
        const tbody = document.createElement('tbody');
        tbody.className = Tbody;

        // Create a row for "Sin Coincidencias"
        const noMatchesRow = document.createElement('tr');
        noMatchesRow.className = 'text-center';

        const noMatchesCell = document.createElement('td');
        noMatchesCell.colSpan = 5;
        noMatchesCell.textContent = 'Sin Coincidencias';

        noMatchesRow.appendChild(noMatchesCell);
        tbody.appendChild(noMatchesRow);
        table.appendChild(tbody);

        // Append the table to the report container
        reportContainer.appendChild(table);

        // Add another line break
        reportContainer.appendChild(document.createElement('br'));

        // Create the second row for pagination
        const row2 = document.createElement('div');
        row2.className = 'row';

        const col2 = document.createElement('div');
        col2.className = 'col-lg-12';

        const pageSelection = document.createElement('div');
        pageSelection.id = PageSelection;
        pageSelection.className = 'pagination-centered';

        // Append elements to the second row
        col2.appendChild(pageSelection);
        row2.appendChild(col2);
        reportContainer.appendChild(row2);

        // Create the export buttons container
        const divExportTable = document.createElement('div');
        divExportTable.className = 'divExportTable col-lg-12';

        // Create the Excel export button
        const btnExportExcel = document.createElement('span');
        btnExportExcel.title = 'Exportar a excel (Solo tablas)';
        btnExportExcel.className = 'btn btn-default btnExportExcel';
        btnExportExcel.innerHTML = '<i class="fa fa-file-excel-o" style="color:#0f8753"></i>';

        // Create the CSV export button
        const btnExportCSV = document.createElement('span');
        btnExportCSV.title = 'Exportar a CSV (Solo tablas)';
        btnExportCSV.className = 'btn btn-default btnExportCSV';
        btnExportCSV.innerHTML = '<i class="fas fa-file-csv" style="color:#0f8753"></i>';

        // Create the PDF export button
        const btnExportPDF = document.createElement('span');
        btnExportPDF.title = 'Exportar a PDF (Solo tablas)';
        btnExportPDF.className = 'btn btn-default btnExportPDF';
        btnExportPDF.innerHTML = '<i class="fa fa-file-pdf-o" style="color:#0f8753"></i>';

        // Append buttons to the container
        divExportTable.appendChild(btnExportExcel);
        divExportTable.appendChild(btnExportCSV);
        divExportTable.appendChild(btnExportPDF);

        // Append the export buttons container to the specified container
        $(reportContainer).append(divExportTable);

        // Return the generated report container
        return mainContainer;
    },
    //Convierte tablas HTML a Excel y las descarga
    HTMLTableToExcel: function (Table, Name) {
        var htmls = '<span>' + Name + '</span><br>' + Table.prop('outerHTML');
        var uri = 'data:application/vnd.ms-excel;base64,';
        var template = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>{worksheet}</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body><table>{table}</table></body></html>';
        var base64 = function (s) {
            return window.btoa(unescape(encodeURIComponent(s)))
        };
        var format = function (s, c) {
            return s.replace(/{(\w+)}/g, function (m, p) {
                return c[p];
            })
        };
        var ctx = {
            worksheet: 'Worksheet',
            table: htmls
        }

        var link = document.createElement("a");
        link.download = Name + ".xls";
        link.href = uri + base64(format(template, ctx));
        link.click();
    },
    HTMLTableToCSV: function (Table, Name) {

        var csv = [];
        var rows = Table[0].querySelectorAll("tr");

        for (var i = 0; i < rows.length; i++) {
            var row = [],
                cols = rows[i].querySelectorAll("td, th");

            for (var j = 0; j < cols.length; j++)
                row.push(cols[j].innerText.replace(/,/g, '').trim());

            csv.push(row.join("|"));
        }

        // Download CSV
        var csvFile;
        var downloadLink;

        // CSV FILE
        csvFile = new Blob([csv.join("\n")], { type: "text/csv" });

        // Download link
        downloadLink = document.createElement("a");

        // File name
        downloadLink.download = Name + '.csv';

        // We have to create a link to the file
        downloadLink.href = window.URL.createObjectURL(csvFile);

        // Make sure that the link is not displayed
        downloadLink.style.display = "none";

        // Add the link to your DOM
        document.body.appendChild(downloadLink);

        // Lanzamos
        downloadLink.click();
    },
    HTMLTableToPDF: function (Table, Name) {
        var doc = new jsPDF();
        doc.autoTable({ html: Table[0] });
        doc.save(Name + '.pdf');
    },
    EnableDoubleScroll: function (divContainer) {
        $(divContainer).before('<div class="scroll2" style="overflow-x:auto;"><div style=" height: 1px;margin: 0 1%;"></div></div>');
        $(".scroll2 div").width($(divContainer).width());
        $(divContainer).on("scroll", function () {
            $(".scroll2").scrollLeft($(this).scrollLeft());
        });
        $(".scroll2").on("scroll", function () {
            $(divContainer).scrollLeft($(this).scrollLeft());
        });
    },
    BootPageInitialize: function (paginationContainers) {

        $(paginationContainers).html('');
        $(paginationContainers).bootpag({
            total: 1,
            page: 1,
            maxVisible: 5,
            leaps: false,
            firstLastUse: true,
            first: '← Primero',
            last: 'Ultimo →',
            wrapClass: 'pagination',
            activeClass: 'active',
            disabledClass: 'disabled',
            nextClass: 'next',
            prevClass: 'prev',
            lastClass: 'last',
            firstClass: 'first'
        });
    },
    //quill editor
    IniciaQuill: function (Container) {
        var toolbarOptions = [
            ['bold', 'italic', 'underline', 'strike'], // toggled buttons
            ['blockquote', 'link', 'image', 'code-block'],

            [{ 'header': 1 }, { 'header': 2 }], // custom button values
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            [{ 'script': 'sub' }, { 'script': 'super' }], // superscript/subscript
            [{ 'indent': '-1' }, { 'indent': '+1' }], // outdent/indent
            [{ 'direction': 'rtl' }], // text direction                   

            [{ 'size': ['small', false, 'large', 'huge'] }], // custom dropdown
            [{ 'header': [1, 2, 3, 4, 5, 6, false] }],

            [{ 'color': [] }, { 'background': [] }], // dropdown with defaults from theme
            [{ 'font': [] }],
            [{ 'align': [] }],

            ['clean']
            // ,                                        // remove formatting button
            // ['table']
        ];

        //**************************************************************************************
        if ($(Container).children('.ql-editor').length == 0) {
            var quill = new Quill(Container, {
                modules: {
                    toolbar: toolbarOptions,
                    imageDrop: true,
                    imagePaste: {},
                    imageResize: {
                        displaySize: true
                    }
                },
                theme: 'snow' // or 'bubble'   
            });
        }
    },
    EncodeQuill: function (string) {
        return string.replace(/([\&"<>áéíóúñÁÉÍÓÚÑ])/g, function (str, item) {
            return xml_special_to_escaped_one_map[item];
        });
    },
    DecodeQuill(string) {
        return string.replace(/(&quot;|&lt;|&gt;|&amp;|&aacute;|&eacute;|&iacute;|&oacute;|&uacute;|&ntilde;|&Aacute;|&Eacute;|&Iacute;|&Oacute;|&Uacute;|&Ntilde;)/g,
            function (str, item) {
                return escaped_one_to_xml_special_map[item];
            });
    },
    ////create URL parameters from Object
    EncodeURLData(data) {
        const ret = [];
        for (let d in data)
            ret.push(encodeURIComponent(d) + '=' + encodeURIComponent(data[d]));
        return ret.join('&');
    },
    //MAPS API
    CheckTrueOrFalse: function (Check, value) {
        if (value == true) {
            $(Check).prop('checked', true);
        } else {
            $(Check).prop('checked', false);
        }
    },
    CheckTrueOrFalseValue: function (Check, Hide) {
        if ($(Check).is(':checked')) {
            $(Hide).val("true");
        } else {
            $(Hide).val("false");
        }
    },
    //MAPS
    MapBounds: function (points) {
        let mapBounds = new google.maps.LatLngBounds();
        for (let i = 0; i < points.length - 1; i++) {
            mapBounds.extend(points[i]);
        }
        return mapBounds;
    },

    // Modal Confirmation
    Confirmation: function (Title, Message, OnAccept, OnCancel) {
        // crear modal dinamicamente
        if ($('#ModalConfirmation').length) {
            $('#ModalConfirmation').remove();
        }
        var modalHtml = `
                <div class="modal fade" id="ModalConfirmation" tabindex="-1" role="dialog" aria-labelledby="ModalConfirmationLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered" role="document" style="max-width: 500px;">
                <div class="modal-content" style="border-radius: 12px; box-shadow: 0 4px 24px rgba(60,140,220,0.15); overflow: hidden;">
                
                <!-- Header -->
                <div class="modal-header" style="background: #3c8dbc; color: #fff; display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.25rem;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                    <i class="fa fa-question-circle" style="font-size: 2rem; color: #fff;"></i>
                    <h5 class="modal-title" id="ModalConfirmationLabel" style="margin: 0; font-weight: 600;">${Title}</h5>
                    </div>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: #fff; opacity: 1; font-size: 1.5rem; line-height: 1;">
                    <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                
                <!-- Body -->
                <div class="modal-body" style="font-size: 2.1rem; color: #444; padding: 1.5rem;">
                    ${Message}
                </div>
                
                <!-- Footer -->
                <div class="modal-footer" style="border-top: 1px solid #e5e5e5; padding: 1rem 1.25rem; display: flex; justify-content: flex-end; gap: 10px;">
                    <button type="button" class="btn btn-danger" id="btnCancel" data-dismiss="modal" style="min-width: 100px; border-radius: 6px;">Cancelar</button>
                    <button type="button" class="btn btn-primary" id="btnAccept" style="min-width: 100px; border-radius: 6px;">Aceptar</button>
                </div>
                
                </div>
            </div>
            </div>
            `;
        $('body').append(modalHtml);
        // asignar eventos a los botones
        $('#btnAccept').on('click', function () {
            if (OnAccept && typeof OnAccept === 'function') {
                OnAccept();
            }
            $('#ModalConfirmation').modal('hide');
        });
        $('#btnCancel').on('click', function () {
            if (OnCancel && typeof OnCancel === 'function') {
                OnCancel();
            }
            $('#ModalConfirmation').modal('hide');
        });
        // mostrar modal
        $('#ModalConfirmation').modal('show');
    },
    /**
     * Convierte una fecha de diferentes formatos a un formato específico
     * @param {string} fechaInput - La fecha a convertir (puede ser datetime-local, ISO, etc)
     * @param {string} formatoSalida - El formato deseado ('dd/MM/yyyy', 'yyyy-MM-dd', 'datetime-local', etc). Default: 'dd/MM/yyyy'
     * @returns {string} - La fecha convertida en el formato especificado, o string vacío si hay error
     * 
     * Ejemplo de uso:
     * Helpers.ConvertirFecha('2025-11-10T14:30', 'dd/MM/yyyy') → '10/11/2025'
     * Helpers.ConvertirFecha('10/11/2025', 'yyyy-MM-dd') → '2025-11-10'
     * Helpers.ConvertirFecha('2025-11-10 14:30:00', 'dd/MM/yyyy HH:mm') → '10/11/2025 14:30'
     */
    ConvertirFecha: function (fechaInput, formatoSalida = 'dd/MM/yyyy') {
        if (!fechaInput || typeof fechaInput !== 'string') {
            console.warn('ConvertirFecha: Entrada inválida', fechaInput);
            return '';
        }

        fechaInput = fechaInput.trim();
        if (!fechaInput) {
            console.warn('ConvertirFecha: String vacío');
            return '';
        }

        let fechaObj = null;

        try {
            // Detectar formato y convertir a objeto Date
            if (/^\d{4}-\d{2}-\d{2}T/.test(fechaInput)) {
                // Formato datetime-local: yyyy-mm-ddTHH:mm o yyyy-mm-ddTHH:mm:ss
                fechaObj = new Date(fechaInput);
            } else if (/^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:?\d{0,2}$/.test(fechaInput)) {
                // Formato ISO: yyyy-mm-dd HH:mm o yyyy-mm-dd HH:mm:ss
                fechaObj = new Date(fechaInput.replace(' ', 'T'));
            } else if (/^\d{4}-\d{2}-\d{2}$/.test(fechaInput)) {
                // Formato: yyyy-mm-dd (solo fecha)
                fechaObj = new Date(fechaInput + 'T00:00:00');
            } else if (/^\d{2}\/\d{2}\/\d{4}$/.test(fechaInput)) {
                // Formato: dd/mm/yyyy (solo fecha)
                const partes = fechaInput.split('/');
                fechaObj = new Date(partes[2], partes[1] - 1, partes[0]);
            } else if (/^\d{2}\/\d{2}\/\d{4}\s\d{2}:\d{2}/.test(fechaInput)) {
                // Formato: dd/mm/yyyy HH:mm o dd/mm/yyyy HH:mm:ss
                const partes = fechaInput.split(' ');
                const fechaParte = partes[0].split('/');
                const horaParte = partes[1].split(':');
                fechaObj = new Date(fechaParte[2], fechaParte[1] - 1, fechaParte[0], horaParte[0], horaParte[1], horaParte[2] || 0);
            } else {
                // Intentar parseo genérico
                fechaObj = new Date(fechaInput);
            }

            // Validar que la fecha sea válida
            if (isNaN(fechaObj.getTime())) {
                console.warn('ConvertirFecha: Fecha inválida después del parseo', fechaInput);
                return '';
            }

            // Obtener componentes de la fecha
            const dia = String(fechaObj.getDate()).padStart(2, '0');
            const mes = String(fechaObj.getMonth() + 1).padStart(2, '0');
            const año = fechaObj.getFullYear();
            const hora = String(fechaObj.getHours()).padStart(2, '0');
            const minuto = String(fechaObj.getMinutes()).padStart(2, '0');
            const segundo = String(fechaObj.getSeconds()).padStart(2, '0');

            // Aplicar formato de salida
            switch (formatoSalida) {
                case 'dd/MM/yyyy':
                    return `${dia}/${mes}/${año}`;
                case 'yyyy-MM-dd':
                    return `${año}-${mes}-${dia}`;
                case 'datetime-local':
                    return `${año}-${mes}-${dia}T${hora}:${minuto}`;
                case 'dd/MM/yyyy HH:mm':
                    return `${dia}/${mes}/${año} ${hora}:${minuto}`;
                case 'dd/MM/yyyy HH:mm:ss':
                    return `${dia}/${mes}/${año} ${hora}:${minuto}:${segundo}`;
                case 'yyyy-MM-dd HH:mm':
                    return `${año}-${mes}-${dia} ${hora}:${minuto}`;
                case 'yyyy-MM-dd HH:mm:ss':
                    return `${año}-${mes}-${dia} ${hora}:${minuto}:${segundo}`;
                default:
                    // Si no reconoce el formato, retorna en dd/MM/yyyy
                    console.warn(`ConvertirFecha: Formato desconocido "${formatoSalida}", usando dd/MM/yyyy por defecto`);
                    return `${dia}/${mes}/${año}`;
            }
        } catch (error) {
            console.error('ConvertirFecha: Error en conversión', error, fechaInput);
            return '';
        }
    },
}