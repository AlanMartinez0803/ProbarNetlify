using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNet.Identity;
using Microsoft.AspNet.Identity.EntityFramework;
using System;
using System.ComponentModel.DataAnnotations;
using Microsoft.Ajax.Utilities;

namespace SistemaErpMapco.Models
{
    // Puede agregar datos del perfil del usuario agregando más propiedades a la clase ApplicationUser. Para más información, visite http://go.microsoft.com/fwlink/?LinkID=317594.
    public class ApplicationUser : IdentityUser
    {
        //public int Departamento_IdDepartamento { get; set; }
        public string NumeroEmpleado { get; set; }
        public string UsuarioComercial { get; set; }
        public string NombreCompleto{get;set;}
        public int ? IdSucursal {get;set;}
        [DataType(DataType.DateTime)]
        public Nullable<System.DateTime> LastLogIn { get; set; }
        [StringLength(50)]
        public string LastLogInIP { get; set; }
        [DataType(DataType.DateTime)]
        public Nullable<System.DateTime> LastLogOut { get; set; }
        public Nullable<int> UserInsert { get; set; }
        public Nullable<int> UserUpdate { get; set; }
        [DataType(DataType.DateTime)]
        public Nullable<System.DateTime> FechaInsert { get; set; }
        [DataType(DataType.DateTime)]
        public Nullable<System.DateTime> FechaUpdate { get; set; }
        [DataType(DataType.DateTime)]
        public Nullable<System.DateTime> LastUpdateSucursal { get; set; }

        public async Task<ClaimsIdentity> GenerateUserIdentityAsync(UserManager<ApplicationUser> manager)
        {
            // Tenga en cuenta que el valor de authenticationType debe coincidir con el definido en CookieAuthenticationOptions.AuthenticationType
            var userIdentity = await manager.CreateIdentityAsync(this, DefaultAuthenticationTypes.ApplicationCookie);

            // Agregar aquí notificaciones personalizadas de usuario

            return userIdentity;
        }

        public async Task<ClaimsIdentity> GenerateUserIdentityAsync(UserManager<ApplicationUser, string> manager, ClaimsIdentity CurrentIdentity)
        {
            //// Tenga en cuenta que el valor de authenticationType debe coincidir con el definido en CookieAuthenticationOptions.AuthenticationType
            //var userIdentity = await manager.CreateIdentityAsync(this, DefaultAuthenticationTypes.ApplicationCookie);

            //// Agregar aquí notificaciones personalizadas de usuario

            //return userIdentity;

            // Note the authenticationType must match the one defined in CookieAuthenticationOptions.AuthenticationType
            var userIdentity = await manager.CreateIdentityAsync(this, DefaultAuthenticationTypes.ApplicationCookie);

            var claims =  CurrentIdentity.Claims;
            //userIdentity.AddClaim(new Claim(CustomClaims.SessionClaims.NumeroERP, Helpers.Universales.GetIdentityValues().NumeroERP));
            //userIdentity.AddClaim(new Claim(CustomClaims.SessionClaims.Nombre, Helpers.Universales.GetIdentityValues().Nombre));
            //userIdentity.AddClaim(new Claim(CustomClaims.SessionClaims.NumeroSucursal, Helpers.Universales.GetIdentityValues().NumeroSucursal));
            //userIdentity.AddClaim(new Claim(CustomClaims.SessionClaims.SucursalSeleccionada, Helpers.Universales.GetIdentityValues().SucursalSeleccionada));
            //userIdentity.AddClaim(new Claim(CustomClaims.SessionClaims.ClientIP, Helpers.Universales.GetIdentityValues().ClientIP));

            // Re validate existing Claims here
            foreach (var Claim in CurrentIdentity.Claims)
            {
                if (!userIdentity.HasClaim(Claim.Type, Claim.Value))
                    userIdentity.AddClaim(new Claim(Claim.Type, Claim.Value));
            }

            return userIdentity;

        }
    }
    public class ApplicationRole : IdentityRole
    {
        public ApplicationRole()
        {
            base.Id = Guid.NewGuid().ToString();
        }

        public ApplicationRole(string Name, int? ApplicationId)
        {
            this.Name = Name;
            this.ApplicationId = ApplicationId;
        }

        public int? ApplicationId { get; set; }
    }
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser, ApplicationRole, string, IdentityUserLogin, IdentityUserRole, IdentityUserClaim>
    {
        public ApplicationDbContext()
            //prueba para solo trabajar con ERPMapcoEntities
            : base("DefaultConnection")
            //: base("ERPMapcoEntities", throwIfV1Schema: false)
        {
            this.Configuration.LazyLoadingEnabled = false;
            this.Configuration.ProxyCreationEnabled = false;
        }

        public static ApplicationDbContext Create()
        {
            return new ApplicationDbContext();
        }
    }
}