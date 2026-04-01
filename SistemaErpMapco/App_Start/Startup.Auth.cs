using Microsoft.AspNet.Identity;
using Microsoft.AspNet.Identity.Owin;
using Microsoft.IdentityModel.Tokens;
using Microsoft.Owin;
using Microsoft.Owin.Security;
using Microsoft.Owin.Security.Cookies;
using Microsoft.Owin.Security.Jwt;
using Owin;
using SistemaErpMapco.App_Start;
using SistemaErpMapco.Models;
using System;
using System.Configuration;
using System.Security.Claims;
using System.Text;

namespace SistemaErpMapco
{
    public partial class Startup
    {
        // Para obtener más información para configurar la autenticación, visite http://go.microsoft.com/fwlink/?LinkId=301864
        public void ConfigureAuth(IAppBuilder app)
        {
            // Configure el contexto de base de datos, el administrador de usuarios y el administrador de inicios de sesión para usar una única instancia por solicitud
            app.CreatePerOwinContext(ApplicationDbContext.Create);
            app.CreatePerOwinContext<ApplicationUserManager>(ApplicationUserManager.Create);
            app.CreatePerOwinContext<ApplicationSignInManager>(ApplicationSignInManager.Create);
            app.CreatePerOwinContext<ApplicationRoleManager>(ApplicationRoleManager.Create);

            //tiempo de sesion aumentado a peticion de synergy, por el sistema de compras 29/03/2018
            var timeOut = TimeSpan.FromHours(4);
            int vI = 3;

            //var isAdmin = Claims.Any(c => c.Type == ClaimTypes.Role && c.Value == "AdminRoleName");
            // Permitir que la aplicación use una cookie para almacenar información para el usuario que inicia sesión
            // y una cookie para almacenar temporalmente información sobre un usuario que inicia sesión con un proveedor de inicio de sesión de terceros
            // Configurar cookie de inicio de sesión
            //app.UseCookieAuthentication(new CookieAuthenticationOptions
            //{
            //    AuthenticationType = DefaultAuthenticationTypes.ApplicationCookie,
            //    LoginPath = new PathString("/Account/Login"),
            //    Provider = new CookieAuthenticationProvider
            //    {
            //        OnResponseSignIn = signInContext =>
            //        {
            //            //List<Claim> role = signInContext.Identity.Claims.Where(f => f.Type == "http://schemas.microsoft.com/ws/2008/06/identity/claims/role").ToList();
            //            //foreach (Claim item in role)
            //            //{
            //            //    if (item.Value.Contains("InspectorCorefa") || item.Value.Contains("Zeus") || item.Value.Contains("Desarrollo"))
            //            //    {
            //            //        timeOut = TimeSpan.FromMinutes(60);
            //            //        vI = 3;
            //            //        break;
            //            //    }
            //            //}

            //            signInContext.Properties.ExpiresUtc = DateTime.UtcNow.Add(timeOut);
            //        },

            //        //// Permite a la aplicación validar la marca de seguridad cuando el usuario inicia sesión.
            //        //// Es una característica de seguridad que se usa cuando se cambia una contraseña o se agrega un inicio de sesión externo a la cuenta. 
            //        OnValidateIdentity = context => SecurityStampValidator.OnValidateIdentity<ApplicationUserManager, ApplicationUser, string>(
            //           validateInterval: TimeSpan.FromHours(vI),
            //           regenerateIdentityCallback: (manager, user) =>
            //           user.GenerateUserIdentityAsync(manager, context.Identity),
            //           getUserIdCallback: (ci) => ci.GetUserId()).Invoke(context)
            //    },

            //    SlidingExpiration = false,
            //    ExpireTimeSpan = timeOut
            //});

            ////Permite utilizar JWT para autenticar 
            //app.UseJwtBearerAuthentication(new JwtBearerAuthenticationOptions
            //{
            //    AuthenticationType = DefaultAuthenticationTypes.ExternalBearer,
            //    AuthenticationMode = AuthenticationMode.Active, // Block requests
            //    AllowedAudiences = new[] { ConfigurationManager.AppSettings["JWT:ValidAudience"] },
            //    TokenValidationParameters = new TokenValidationParameters
            //    {
            //        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(ConfigurationManager.AppSettings["JWT:Secret"])),
            //        ValidAudience = ConfigurationManager.AppSettings["JWT:ValidAudience"],
            //        ValidIssuer = ConfigurationManager.AppSettings["JWT:ValidIssuer"]
            //    }
            //});

            ////Permite que la aplicacion utilice API KEY como mecanismo de autenticacion
            //app.Use(async (context, next) =>
            //{
            //    var apiKey = context.Request.Headers.Get("X-API-KEY");

            //    if (!string.IsNullOrEmpty(apiKey) && CustomAuthorizeAttribute.IsValidApiKey(apiKey))
            //    {
            //        var claims = new[]
            //        {
            //            new Claim(ClaimTypes.NameIdentifier, "ApiKeyClient"),
            //            new Claim(ClaimTypes.Name, "ApiKeyClient"),
            //            new Claim("AuthScheme", AuthSchemes.ApiKey),
            //            new Claim(ClaimTypes.Role, "ApiKeyClient")
            //        };

            //        var identity = new ClaimsIdentity(claims, AuthSchemes.ApiKey);
            //        context.Authentication.User = new ClaimsPrincipal(identity);
            //    }

            //    await next.Invoke();
            //});

            //app.UseExternalSignInCookie(DefaultAuthenticationTypes.ExternalCookie);

            // Permite que la aplicación almacene temporalmente la información del usuario cuando se verifica el segundo factor en el proceso de autenticación de dos factores.
            //app.UseTwoFactorSignInCookie(DefaultAuthenticationTypes.TwoFactorCookie, TimeSpan.FromMinutes(5));

            // Permite que la aplicación recuerde el segundo factor de verificación de inicio de sesión, como el teléfono o correo electrónico.
            // Cuando selecciona esta opción, el segundo paso de la verificación del proceso de inicio de sesión se recordará en el dispositivo desde el que ha iniciado sesión.
            // Es similar a la opción Recordarme al iniciar sesión.
            //app.UseTwoFactorRememberBrowserCookie(DefaultAuthenticationTypes.TwoFactorRememberBrowserCookie);

            // Quitar los comentarios de las siguientes líneas para habilitar el inicio de sesión con proveedores de inicio de sesión de terceros
            //app.UseMicrosoftAccountAuthentication(
            //    clientId: "",
            //    clientSecret: "");

            //app.UseTwitterAuthentication(
            //   consumerKey: "",
            //   consumerSecret: "");

            //app.UseFacebookAuthentication(
            //   appId: "",
            //   appSecret: "");

            //app.UseGoogleAuthentication(new GoogleOAuth2AuthenticationOptions()
            //{
            //    ClientId = "",
            //    ClientSecret = ""
            //});
        }
    }
}