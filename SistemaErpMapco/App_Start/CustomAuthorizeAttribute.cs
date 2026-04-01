using System;
using System.Configuration;
using System.Linq;
using System.Security.Claims;
using System.Web;
using System.Web.Mvc;

namespace SistemaErpMapco.App_Start
{
    [AttributeUsage(AttributeTargets.Method)]
    public class CustomAuthorizeAttribute : AuthorizeAttribute
    {
        public string[] Schemes { get; set; }

        protected override bool AuthorizeCore(HttpContextBase httpContext)
        {
            var user = httpContext.User as ClaimsPrincipal;
            if (user == null || !user.Identity.IsAuthenticated)
                return false;

            if (Schemes == null || Schemes.Length == 0)
                return true;

            return Schemes.Any(s =>
                user.Identities.Any(i =>
                    string.Equals(i.AuthenticationType, s, StringComparison.OrdinalIgnoreCase)
                ));
        }

        protected override void HandleUnauthorizedRequest(AuthorizationContext filterContext)
        {
            filterContext.Result = new HttpStatusCodeResult(401, "Unauthorized");
        }

        public static bool IsValidApiKey(string apiKey)
        {
            return IsValid(apiKey);
        }

        private static bool IsValid(string apiKey)
        {
            var keys = ConfigurationManager.AppSettings.AllKeys
                .Where(k => k.StartsWith("X-API-KEYS:", StringComparison.OrdinalIgnoreCase))
                .Select(k => ConfigurationManager.AppSettings[k]);

            return keys.Contains(apiKey);
        }
    }
}