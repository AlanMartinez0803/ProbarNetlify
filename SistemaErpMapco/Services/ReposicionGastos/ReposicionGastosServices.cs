using SistemaErpMapco.Models.ReposicionGastosModel;
using SistemaErpMapco.Repositorio.Repository;
using System.Collections.Generic;

namespace SistemaErpMapco.Services.ReposicionGastos
{
    public class ReposicionGastosServices
    {
        private readonly ReposicionGastosRepository _Repo;

        

        public ReposicionGastosServices()
        {
            _Repo = new ReposicionGastosRepository();
        }
        public List<ReposicionGastosModel> ObtenerGastos()
        {
            return _Repo.ObtenerGastos();
        } 
    }
}