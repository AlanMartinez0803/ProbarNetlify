using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Data.Entity.Infrastructure;
using System.Linq;
using System.Web;

namespace SistemaErpMapco.Models
{
    public class ctxOverride
    {

    }
}

namespace DataAccessEdmx33
{
    public partial class context : DbContext
    {
        public context()
            : base("name=BdmapcoMEntities")
        {
            ((IObjectContextAdapter)this).ObjectContext.CommandTimeout = 180;
            this.Configuration.LazyLoadingEnabled = false;
            this.Configuration.ProxyCreationEnabled = false;
        }
    }
}

namespace DataModel
{
    public partial class context : DbContext
    {
        public context()
            : base("name=ERPMapcoEntities")
        {
            ((IObjectContextAdapter)this).ObjectContext.CommandTimeout = 180;
            this.Configuration.LazyLoadingEnabled = false;
            this.Configuration.ProxyCreationEnabled = false;
        }
    }
}