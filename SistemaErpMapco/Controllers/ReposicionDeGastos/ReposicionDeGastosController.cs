using Newtonsoft.Json;
using SistemaErpMapco.Services.ReposicionGastos;
using System;
using System.Linq;
using System.Web.Mvc;

namespace SistemaErpMapco.Controllers.ReposicionDeGastos
{
    public class ReposicionDeGastosController : Controller
    {
        private readonly ReposicionGastosServices _service;
        public ReposicionDeGastosController()
        {
            _service = new ReposicionGastosServices();
        }
        // GET: ReposicionDeGastos
        [HttpGet]
        public ActionResult ObtenerGastos(int pagina = 1, int tamanio = 50)
        {
            var data = _service.ObtenerGastos();

            var datosTotales = data.Count;
            var paginado = data
                .Skip((pagina - 1) * tamanio)
                .Take(tamanio)
                .ToList();
            var resultado = new
            {
                datos = paginado,
                totalRegistro = datosTotales,
                paginaes = pagina,
                totalPagins = (int)Math.Ceiling((double)datosTotales / tamanio)
            };
            
            var json = JsonConvert.SerializeObject(resultado);
            return Content(json, "application/json");
        }
        public ActionResult ReposicionDeGastosIndex()
        {
            return View();
        }
    }
}