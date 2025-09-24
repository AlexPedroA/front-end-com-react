import service from "./service-config";

function obterTodos() {
  return service.get("/clientes");
}

function adicionar(cliente) {
  return service.post("/clientes", cliente);
}

function editar(cliente) {
  return service.put(`/clientes/${cliente.id}`, cliente);
}

function excluir(id) {
  return service.delete(`/clientes/${id}`);
}
export default  {
    obterTodos,
    adicionar,
    editar,
    excluir
}