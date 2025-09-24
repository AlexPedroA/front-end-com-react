import service from "./service-config";

function obterTodos() {
  return service.get("/produtos");
}

function adicionar(produto) {
  return service.post("/produtos", produto);
}

function editar(produto) {
  return service.put(`/produtos/${produto.id}`, produto);
}

function excluir(id) {
  return service.delete(`/produtos/${id}`);
}
export default  {
    obterTodos,
    adicionar,
    editar,
    excluir
}