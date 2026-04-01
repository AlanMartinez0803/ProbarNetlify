using System.Web;

namespace SistemaErpMapco.Utils
{
    public static class Utils
    {
        public static string GetIPHelper()
        {
            string ip = HttpContext.Current.Request.UserHostAddress;
            return ip;
        }
    }
}