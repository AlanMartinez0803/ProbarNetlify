using System;

namespace SistemaErpMapco.Models.ReposicionGastosModel
{
    public class ReposicionGastosModel
    {
        public int IdLote { get; set; }
        public int IdSucursal { get; set; }
        public string Sucursal { get; set; }
        public int IdBanco { get; set; }
        public int IdTipoLote { get; set; }
        public string TipoLote { get; set; }           // Ya viene como texto del CASE del SP
        public string Lote { get; set; }
        public string NumeroCheque { get; set; }
        public DateTime? FechaLote { get; set; }
        public DateTime? FechaElabora { get; set; }
        public string UsuarioElabora { get; set; }
        public DateTime? FechaAutSuc { get; set; }
        public string UsuarioAutSuc { get; set; }
        public DateTime? FechaAutCorp { get; set; }
        public string UsuarioAutCorp { get; set; }
        public int? Status { get; set; }
        public string StatusLote { get; set; }
        public int? IdPoliza_ch { get; set; }
        public int? IdConsolidado { get; set; }
        public int? EstadoPoliza { get; set; }
        public string PolizaEstatus { get; set; }      // Descripcion del estatus de la poliza
        public int? SucursalCobroRepo { get; set; }
        public int? TipoPago { get; set; }
        public int? IdProveedor { get; set; }
        public string Proveedor { get; set; }          // Ya viene formateado (nombre o razon social)
        public string ResponsableSucursal { get; set; }
        public decimal TotalLote { get; set; }
        public string Zona { get; set; }
        public string Estado { get; set; }
    }
}