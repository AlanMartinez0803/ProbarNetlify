using Microsoft.AspNet.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web.Mvc;

namespace SistemaErpMapco.Controllers
{

    public class HomeController : Controller
    {
        private readonly DateTime fecha = DateTime.Now;
        private string CurrentUser;
        private readonly string errorDefault = "Ocurrio un error";
        private string Mensaje = "";
        private bool errorLogin = false;
        string error = "";

        public HomeController()
        {
            //CurrentUser = Helpers.Universales.GetIdentityValues().NumeroERP;
        }

        public ActionResult Index()
        {
            //if (!User.Identity.IsAuthenticated)
            //{
            //    return RedirectToAction("Login", "Account");
            //}


            string actionName = this.ControllerContext.RouteData.Values["action"].ToString();
            string controllerName = this.ControllerContext.RouteData.Values["controller"].ToString();

            ViewBag.ActionName = actionName;
            ViewBag.ControllerName = controllerName;
            ViewBag.Title = "Pagina de inicio";
            ViewBag.V2 = true;

            return View();
        }
        public ActionResult IndexV2()
        {
            //if (!User.Identity.IsAuthenticated)
            //{
            //    return RedirectToAction("Login", "Account");
            //}


            string actionName = this.ControllerContext.RouteData.Values["action"].ToString();
            string controllerName = this.ControllerContext.RouteData.Values["controller"].ToString();

            ViewBag.ActionName = actionName;
            ViewBag.ControllerName = controllerName;
            ViewBag.Title = "Pagina de inicio";

            return View();
        }

        public ActionResult About()
        {
            var ttttt = User.Identity.IsAuthenticated;

            ViewBag.Message = "Your application description page.";

            return View();
        }

        public ActionResult Contact()
        {
            ViewBag.Message = "Your contact page.";

            return View();
        }

        public ActionResult Rate()
        {
            return View();
        }
    }
}