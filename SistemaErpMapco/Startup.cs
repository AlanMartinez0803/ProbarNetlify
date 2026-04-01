using Microsoft.Owin;
using Owin;

[assembly: OwinStartupAttribute(typeof(SistemaErpMapco.Startup))]
namespace SistemaErpMapco
{
    public partial class Startup
    {
        public void Configuration(IAppBuilder app)
        {
            ConfigureAuth(app);
            app.MapSignalR();
        }
    }
}
