using SistemaErpMapco.Models.ReposicionGastosModel;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data.SqlClient;


namespace SistemaErpMapco.Repositorio.Repository
{
    public class ReposicionGastosRepository
    {
        private readonly string _conectionString;
        public ReposicionGastosRepository()
        {
            _conectionString = ConfigurationManager.ConnectionStrings["DefaultConnection"].ConnectionString;
        }

        public List<ReposicionGastosModel> ObtenerGastos()
        {
            var lista = new List<ReposicionGastosModel>();

            using (SqlConnection conn = new SqlConnection(_conectionString))
            using (SqlCommand cmd = new SqlCommand("SpL_Select_EncabezadoLote", conn))
            {
                cmd.CommandType = System.Data.CommandType.StoredProcedure;

                // Bandera 5: carga todo sin filtros específicos
                cmd.Parameters.AddWithValue("@bandera", 5);
                cmd.Parameters.AddWithValue("@Lote", DBNull.Value);
                cmd.Parameters.AddWithValue("@FechaIni", DBNull.Value);
                cmd.Parameters.AddWithValue("@FechaFin", DBNull.Value);
                cmd.Parameters.AddWithValue("@NumeroCheque", DBNull.Value);
                cmd.Parameters.AddWithValue("@IdConsolidado", DBNull.Value);
                cmd.Parameters.AddWithValue("@SUCURSALPAGO", DBNull.Value);
                cmd.Parameters.AddWithValue("@TIPOLOTE", DBNull.Value);
                cmd.Parameters.AddWithValue("@IdEstatusLote", DBNull.Value);
                cmd.Parameters.AddWithValue("@Poliza", DBNull.Value);   

                conn.Open();
                var reader = cmd.ExecuteReader();

                try
                {
                    while (reader.Read())
                    {
                        lista.Add(new ReposicionGastosModel
                        {
                            IdLote = Convert.ToInt32(reader["IdLote"]),
                            IdSucursal = Convert.ToInt32(reader["IdSucursal"]),
                            Sucursal = reader["Sucursal"].ToString(),
                            IdBanco = Convert.ToInt32(reader["IdBanco"]),
                            IdTipoLote = Convert.ToInt32(reader["IdTipoLote"]),
                            TipoLote = reader["TipoLote"].ToString(),
                            Lote = reader["Lote"].ToString(),
                            NumeroCheque = reader["NumeroCheque"] == DBNull.Value ? null : reader["NumeroCheque"].ToString(),
                            FechaLote = reader["FechaLote"] == DBNull.Value ? (DateTime?)null : Convert.ToDateTime(reader["FechaLote"]),
                            FechaElabora = reader["FechaElabora"] == DBNull.Value ? (DateTime?)null : Convert.ToDateTime(reader["FechaElabora"]),
                            UsuarioElabora = reader["UsuarioElabora"].ToString(),
                            FechaAutSuc = reader["FechaAutSuc"] == DBNull.Value ? (DateTime?)null : Convert.ToDateTime(reader["FechaAutSuc"]),
                            UsuarioAutSuc = reader["UsuarioAutSuc"].ToString(),
                            FechaAutCorp = reader["FechaAutCorp"] == DBNull.Value ? (DateTime?)null : Convert.ToDateTime(reader["FechaAutCorp"]),
                            UsuarioAutCorp = reader["UsuarioAutCorp"].ToString(),
                            Status = reader["Status"] == DBNull.Value ? (int?)null : Convert.ToInt32(reader["Status"]),
                            StatusLote = reader["StatusLote"].ToString(),
                            IdPoliza_ch = reader["IdPoliza_ch"] == DBNull.Value ? (int?)null : Convert.ToInt32(reader["IdPoliza_ch"]),
                            IdConsolidado = reader["IdConsolidado"] == DBNull.Value ? (int?)null : Convert.ToInt32(reader["IdConsolidado"]),
                            EstadoPoliza = reader["EstadoPoliza"] == DBNull.Value ? (int?)null : Convert.ToInt32(reader["EstadoPoliza"]),
                            PolizaEstatus = reader["PolizaEstatus"].ToString(),
                            SucursalCobroRepo = reader["sucursalCobroRepo"] == DBNull.Value ? (int?)null : Convert.ToInt32(reader["sucursalCobroRepo"]),
                            TipoPago = reader["tipopago"] == DBNull.Value ? (int?)null : Convert.ToInt32(reader["tipopago"]),
                            IdProveedor = reader["IdProveedor"] == DBNull.Value ? (int?)null : Convert.ToInt32(reader["IdProveedor"]),
                            Proveedor = reader["Proveedor"].ToString(),
                            ResponsableSucursal = reader["ResponsableSucursal"] == DBNull.Value ? null : reader["ResponsableSucursal"].ToString(),
                            TotalLote = reader["TotalLote"] == DBNull.Value ? 0 : Convert.ToDecimal(reader["TotalLote"]),
                            Zona = reader["Zona"] == DBNull.Value ? null : reader["Zona"].ToString(),
                            Estado = reader["Estado"] == DBNull.Value ? null : reader["Estado"].ToString()
                        });
                    }
                }
                catch (Exception ex)
                {
                    throw new Exception("Error al leer gastos:", ex);
                }
            }

            return lista;
        }
    }
}