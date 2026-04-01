using System.Web;
using System.Web.Optimization;

namespace SistemaErpMapco
{
    public class BundleConfig
    {
        // Para obtener más información sobre las uniones, visite https://go.microsoft.com/fwlink/?LinkId=301862
        public static void RegisterBundles(BundleCollection bundles)
        {
            /*SCRIPT SECTION*/
            bundles.Add(new ScriptBundle("~/bundles/jquery").Include(
            "~/Scripts/jquery-{version}.js",
            "~/Scripts/jquery-ui.js",
            "~/Scripts/jquery.formatCurrency-{version}.js"));

            bundles.Add(new ScriptBundle("~/bundles/jqueryval").Include(
            "~/Scripts/jquery.validate*",
            "~/Scripts/jquery.unobtrusive*",
            "~/Scripts/ValidateLocales.js"));

            //para activar las alertas en un web api
            //bundles.Add(new ScriptBundle("~/bundles/SignalR").Include(
            //            "~/Scripts/signalr/signalr.js"));
            // fin nuevas alertas

            //alertas en el mismo sitio web
            bundles.Add(new ScriptBundle("~/bundles/SignalR").Include(
            "~/Scripts/jquery.signalR-{version}.js"));
            //fin de aleertas en el mismo sitio

            bundles.Add(new ScriptBundle("~/bundles/RenderMenu").Include(
                "~/Scripts/App/Menu/RenderMenu.js"));
            bundles.Add(new ScriptBundle("~/bundles/datepicker").Include(
            "~/Scripts/moment.js",
            "~/Scripts/bootstrap-datepicker.js",
            "~/Scripts/locales/bootstrap-datepicker.es.min.js"));

            bundles.Add(new ScriptBundle("~/bundles/bootstrap").Include(
            "~/Scripts/bootstrap.js",
            "~/Scripts/chosen.jquery.js",
            "~/Scripts/jquery.bootpag.js",
            "~/Scripts/respond.js"));

            bundles.Add(new ScriptBundle("~/bundles/jsPDF").Include(
            "~/Scripts/jsPDF/jspdf.min.js"));

            //AdminLTE
            bundles.Add(new ScriptBundle("~/bundles/app").Include(
            "~/Scripts/dist/js/app.js"
            ));

            //Helpers
            bundles.Add(new ScriptBundle("~/bundles/helpers").Include(
            "~/Scripts/helpers/helpers.js",
            "~/Scripts/helpers/NumeroALetras.js"));

            ////chart.js
            bundles.Add(new ScriptBundle("~/bundles/Chartjs").Include(
            "~/Scripts/Chartjs/Chart.js",
            "~/Scripts/Chartjs/Chart.min.js"));

            //chart.js 3.0
            bundles.Add(new ScriptBundle("~/bundles/Chartjs3").Include(
            "~/Scripts/Chartjs/30/Chart.js",
            "~/Scripts/Chartjs/30/Chart.min.js"
            ));

            //chart.js 4.0
            bundles.Add(new ScriptBundle("~/bundles/Chartjs4").Include(
            "~/Scripts/Chartjs/40/chart.umd.min.js"
            ));

            //HTMLEDITOR quill js
            bundles.Add(new ScriptBundle("~/bundles/quill").Include(
            "~/Scripts/quill/quill.js",
            "~/Scripts/quill/quill.min.js",
            "~/Scripts/quill/image-drop.min.js",
            "~/Scripts/quill/image-paste.min.js",
            "~/Scripts/quill/image-resize.min.js"
            ));

            //PivotTablejs
            bundles.Add(new ScriptBundle("~/bundles/Pivottable").Include(
            "~/Scripts/PivotTable/pivot.js"
            ));

            bundles.Add(new ScriptBundle("~/bundles/PivottableRenderers").Include(
            "~/Scripts/PivotTable/plotly-basic-latest.min.js",
            "~/Scripts/PivotTable/plotly_renderers.js",
            "~/Scripts/PivotTable/pivot.es.js"
            ));

            //jspdf
            bundles.Add(new ScriptBundle("~/bundles/jspdf").Include(
            "~/Scripts/jsPDF/jspdf.min.js",
            "~/Scripts/jsPDF/jspdf.plugin.autotable.min.js"
            ));

            //Maps
            bundles.Add(new ScriptBundle("~/bundles/Maps").Include(
            "~/Scripts/Maps/mapsAPIjs.js"
            ));

            //Html2Canvas
            bundles.Add(new ScriptBundle("~/bundles/html2canvas").Include(
            "~/Scripts/html2canvas/html2canvas.js"
            ));

            //FullCalendar
            bundles.Add(new ScriptBundle("~/bundles/fullCalendar").Include(
            "~/Scripts/FullCalendar/index.global.js"
            ));

            // Use the development version of Modernizr to develop with and learn from. Then, when you're
            // ready for production, use the build tool at http://modernizr.com to pick only the tests you need.
            bundles.Add(new ScriptBundle("~/bundles/modernizr").Include(
            "~/Scripts/modernizr-*"));
            //Master
            bundles.Add(new ScriptBundle("~/bundles/Master").Include(
            "~/Scripts/App/Master/Master.js"
            ));

            //Header
            bundles.Add(new ScriptBundle("~/bundles/Header").Include(
            "~/Scripts/App/Header/Header.js"
            ));

            /*CSS SECTION*/
            //AdminLTE
            bundles.Add(new StyleBundle("~/Content/AdminLTE").Include(
            "~/Content/dist/css/AdminLTE.css",
            "~/Content/dist/css/skins/_all-skins.css"));

            //Site
            bundles.Add(new StyleBundle("~/Content/Site").Include(
            "~/Content/site.css"));

            //Bootstrap
            bundles.Add(new StyleBundle("~/Content/bootstrap").Include(
            "~/Content/bootstrap.css",
            "~/Content/bootstrap-datepicker3.css",
            "~/Content/ChosenBootstrap.css"));

            //FontAwesome
            bundles.Add(new StyleBundle("~/Content/FA").Include(
            "~/Content/font-awesome.css",
            "~/Content/all.6.4.0.css",
            "~/Content/all.6.2.1.css",
            "~/Content/all.css"
            ));

            //LogIn
            bundles.Add(new StyleBundle("~/Content/LogIn").Include(
            "~/Content/LogIn.css"));

            //Extras
            bundles.Add(new StyleBundle("~/Content/Extras").Include(
            "~/Content/chosen.css",
            "~/Content/preloader.css",
            "~/Content/Alertas.css"));

            bundles.Add(new StyleBundle("~/Content/bootstrap-theme").Include(
            "~/Content/bootstrap-theme.css"));

            //HTMLEditor quill js
            bundles.Add(new StyleBundle("~/Content/quill").Include(
            "~/Scripts/quill/quill.snow.css"));

            //PivotTablejs
            bundles.Add(new StyleBundle("~/Content/Pivottable").Include(
            "~/Scripts/PivotTable/pivot.css"));

        }
    }
}
