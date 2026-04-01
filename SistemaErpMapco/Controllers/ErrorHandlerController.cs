using System.Web.Mvc;

namespace SistemaErpMapco.Controllers
{
    public class ErrorHandlerController : Controller
    {
        // GET: ErrorHandler
        public ViewResult Index()
        {
            return View("Error");
        }
        public ViewResult Error_404_NotFound()
        {
            Response.StatusCode = 404;  //you may want to set this to 200
            return View("Error_404_NotFound");
        }
        public ViewResult Error_500_InternalServer()
        {
            Response.StatusCode = 500;  //you may want to set this to 200
            return View("Error_500_InternalServer");
        }
        public ViewResult _Error()
        {
            return View("_Error");
        }
    }
}