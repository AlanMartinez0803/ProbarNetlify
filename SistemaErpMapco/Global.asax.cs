using NLog;
using SistemaErpMapco.Controllers;
using System;
using System.Configuration;
using System.Data.SqlClient;
using System.Web;
using System.Web.Mvc;
using System.Web.Optimization;
using System.Web.Routing;

namespace SistemaErpMapco
{
    public class MvcApplication : System.Web.HttpApplication
    {
        protected void Application_Start()
        {
            LogManager.Setup().LoadConfigurationFromFile("nlog.config");

            AreaRegistration.RegisterAllAreas();
            FilterConfig.RegisterGlobalFilters(GlobalFilters.Filters);
            RouteConfig.RegisterRoutes(RouteTable.Routes);
            BundleConfig.RegisterBundles(BundleTable.Bundles);
            //SqlDependency.Start(ConfigurationManager.ConnectionStrings["DefaultConnection"].ConnectionString);
            //DbConfiguration.SetConfiguration(new MySqlEFConfiguration());
        }
        protected void Application_Error(object sender, EventArgs e)
        {
            var logger = LogManager.GetCurrentClassLogger();
            var exception = Server.GetLastError();

            // Process 404 HTTP errors
            var httpException = exception as HttpException;
            if (httpException != null && httpException.GetHttpCode() == 404)
            {
                Response.Clear();
                Server.ClearError();
                Response.TrySkipIisCustomErrors = true;

                IController controller = new ErrorHandlerController();

                var routeData = new RouteData();
                routeData.Values.Add("controller", "ErrorHandler");
                routeData.Values.Add("action", "Error_404_NotFound");

                var requestContext = new RequestContext(
                     new HttpContextWrapper(Context), routeData);
                controller.Execute(requestContext);
            }

            // Process 500 HTTP errors
            if (httpException != null && httpException.GetHttpCode() == 500)
            {
                Response.Clear();
                Server.ClearError();
                Response.TrySkipIisCustomErrors = true;

                IController controller = new ErrorHandlerController();

                var routeData = new RouteData();
                routeData.Values.Add("controller", "ErrorHandler");
                routeData.Values.Add("action", "Error_404_NotFound");

                var requestContext = new RequestContext(
                     new HttpContextWrapper(Context), routeData);
                controller.Execute(requestContext);
            }

            // Process Default HTTP errors
            if (httpException != null && httpException.GetHttpCode() != 500 && httpException.GetHttpCode() != 404)
            {
                Response.Clear();
                Server.ClearError();
                Response.TrySkipIisCustomErrors = true;

                IController controller = new ErrorHandlerController();

                var routeData = new RouteData();
                routeData.Values.Add("controller", "ErrorHandler");
                routeData.Values.Add("action", "_Error");

                var requestContext = new RequestContext(
                     new HttpContextWrapper(Context), routeData);
                controller.Execute(requestContext);

                logger.Fatal(exception, "Unhandled application error");
            }

            if (httpException == null)
            {
                logger.Fatal("Unhandled application error");

                if (Response != null)
                {
                    Response.Clear();
                    Response.TrySkipIisCustomErrors = true;
                }

                Server.ClearError();

                //IController controller = new AccountController();

                //var routeData = new RouteData();
                //routeData.Values.Add("controller", "Account");
                //routeData.Values.Add("action", "Login");

                ////routeData.Values.Add("controller", "ErrorHandler");
                ////routeData.Values.Add("action", "_Error");

                //var requestContext = new RequestContext(
                //     new HttpContextWrapper(Context), routeData);
                //controller.Execute(requestContext);

                var returnUrl = ((System.Web.HttpApplication)sender).Request.CurrentExecutionFilePath != null ? $"?ReturnUrl={((System.Web.HttpApplication)sender).Request.CurrentExecutionFilePath}" : "";
                Response.Redirect($"~/Account/Login{returnUrl}", true);
            }
        }
        protected void Application_End()
        {
            //prueba para solo trabajar con ERPMapcoEntities
            SqlDependency.Stop(ConfigurationManager.ConnectionStrings["DefaultConnection"].ConnectionString);
            //SqlDependency.Stop(ConfigurationManager.ConnectionStrings["ERPMapcoEntities"].ConnectionString);
        }

        protected void Application_BeginRequest(object sender, EventArgs e)
        {
            var context = HttpContext.Current;
            var response = context.Response;

            response.AddHeader("Access-Control-Allow-Origin", "*");
            response.AddHeader("X-Frame-Options", "ALLOW-FROM *");

            if (context.Request.HttpMethod == "OPTIONS")
            {
                response.AddHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, PATCH, PUT");
                response.AddHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
                response.AddHeader("Access-Control-Max-Age", "1000000");
                response.End();
            }
        }

        //protected void Session_Start()
        //{
        //    DataModel.AspNetUsers CurrentUser = new DataModel.AspNetUsers();
        //    string idUserInsert = User.Identity.GetUserId();
        //    using (DataModel.ERPMapcoEntities cnt = new DataModel.ERPMapcoEntities())
        //    {
        //        CurrentUser = cnt.AspNetUsers.Where(x => x.Id == idUserInsert).SingleOrDefault();
        //        CurrentUser.LastLogIn = DateTime.Now;
        //        cnt.Entry(CurrentUser).State = System.Data.Entity.EntityState.Modified;

        //        cnt.SaveChanges();

        //    }
        //}

        //protected void Session_End()
        //{
        //    DataModel.AspNetUsers CurrentUser = new DataModel.AspNetUsers();
        //    string idUserInsert = User.Identity.GetUserId();
        //    using (DataModel.ERPMapcoEntities cnt = new DataModel.ERPMapcoEntities())
        //    {
        //        CurrentUser = cnt.AspNetUsers.Where(x => x.Id == idUserInsert).SingleOrDefault();
        //        CurrentUser.LastLogOut = DateTime.Now;
        //        cnt.Entry(CurrentUser).State = System.Data.Entity.EntityState.Modified;

        //        cnt.SaveChanges();

        //    }
        //}
    }
}
