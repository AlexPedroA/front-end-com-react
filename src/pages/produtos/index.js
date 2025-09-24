import "./index.css";

import { useState, useEffect } from "react";
import Produto from "../../models/Produto";
import Swal from "sweetalert2";

import produtoService from "../../services/produto-service";


export default function Produtos() {

  const [produtos, setProdutos] = useState([]);
  const [produto, setProduto] = useState(new Produto());
  const [modoEdicao, setModoEdicao] = useState(false);

//   Vai executar toda vez que a tela for carregada
  useEffect(() => {

    produtoService
    .obterTodos()
    .then((response) => {
        setProdutos(response.data);
    })
    .catch((error) => {
      console.error("Erro ao obter produto:", error);
    });

  }, []);

  const adicionar = () => {
    setModoEdicao(false);
    limparModal();
  };

  const editar = (e) => {
    setModoEdicao(true);
    let produtoSelecionado = produtos.find((produto) => produto.id == e.target.id);

    produtoSelecionado.dataCadastro = produtoSelecionado.dataCadastro.substring(0, 10);
    setProduto(produtoSelecionado);

  }

  const excluir = (e) => {
    let produtoSelecionado  = produtos.find((produto) => produto.id == e.target.id);
  
    Swal.fire({
      title: "Deseja excluir o produto " + produtoSelecionado.nome + "?",
      showCancelButton: true,
      confirmButtonText: "Sim",
      cancelButtonText: "Não",
      showLoaderOnConfirm: true,
      icon: "info"     
    }).then((result) => {
      if (result.isConfirmed) {
        excluirProdutoNoBackEnd(produtoSelecionado.id);
      }
    });
  }

  const salvar = () => {

    if(!produto.nome || !produto.observacao || !produto.valor){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Preencha todos os campos obrigatórios.',
      });
      return;
    }

    (modoEdicao)
      ? atualizarProdutoNoBackend(produto) 
      : adicionarProdutoNoBackend(produto)
  };

  const excluirProdutoNoBackEnd = (id) => {
    produtoService.excluir(id)
    .then(() => {
      Swal.fire({
        icon: 'success',
        title: `Produto foi excluído com sucesso!`,
        showConfirmButton: false,
        timer: 5000
      });

      let indice = produtos.findIndex((c) => c.id == id);
      produtos.splice(indice, 1); //Removendo o produto

      setProdutos(lista => [...lista]);  
    });
  }

  const atualizarProdutoNoBackend = (produto) => {
    produtoService.editar(produto)
    .then(() => {

      Swal.fire({
        icon: 'success',
        title: `Produto ${produto.nome} foi atualizado com sucesso!`,
        showConfirmButton: false,
        timer: 5000
      });

      let indice = produtos.findIndex((c) => c.id == produto.id);
      produtos[indice] = produto;

      setProdutos(lista => [...lista]);  
    });
  };

  const adicionarProdutoNoBackend = (produto) => {
    produtoService.adicionar(produto)
    .then((response) => {

      Swal.fire({
        icon: 'success',
        title: `Produto ${produto.nome} foi adicionado com sucesso!`,
        showConfirmButton: false,
        timer: 5000
      });

      setProdutos(lista => [...lista, new Produto(response.data)]);
      limparModal();
    });
  };

  const limparModal = () => {
    setProduto({
      ...produto,
      id: '',
      nome: '',
      observacao: '',
      valor: '',
      quantidadeEstoque: '',
      dataCadastro: ''
    });
  };

  return (
    <div className="container-fluid bg-custom">
      {/* Titulo  */}
      <div className="row">
        <div className="col-sm-12">
          <h4>Controle de produtos</h4>
          <hr />
        </div>
      </div>

      {/* Botão de adicionar produto */}
      <div className="row">
        <div className="col sm-3">
          <button id="btn-adicionar" onClick={adicionar} className="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#modal-produto">
            Adicionar
          </button>
        </div>
      </div>

      {/* Tabela de produtos */}
      <div className="row mt-3">
        <div className="col-sm-12">
          <table className="table table-bordered table-hover">
            <thead>
              <tr>
                <th>Id</th>
                <th>Nome</th>
                <th>Observação</th>
                <th>Valor</th>
                <th>Quantidade</th>
                <th>Data cadastro</th>
                <th>Opções</th>
              </tr>
            </thead>
            <tbody>
            {produtos.map((produto) => (
                <tr key={produto.id}>
                    <td>{produto.id}</td>
                    <td>{produto.nome}</td>
                    <td>{produto.observacao}</td>
                    <td>{produto.valor}</td>
                    <td>{produto.quantidadeEstoque}</td>
                    <td>{new Date(produto.dataCadastro).toLocaleDateString()}</td>
                    <td>
                        <button id={produto.id} onClick={editar} class="btn btn-outline-primary btn-sm mr-3" data-bs-toggle="modal" data-bs-target="#modal-produto">Editar</button>
                        <button id={produto.id} onClick={excluir} class="btn btn-outline-primary btn-sm mr-3">Excluir</button>
                    </td>
                </tr>
            ))};

            </tbody>
          </table>
        </div>
      </div>

      {/* Modal do produto */}
      <div className="modal" id="modal-produto">
        <div className="modal-dialog">
          <div className="modal-content">
            {/* Modal Header  */}
            <div className="modal-header">
              <h4 className="modal-title"> {modoEdicao ? 'Editar': 'Adicionar'} produto</h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            {/* Modal body  */}
            <div className="modal-body">
              <div className="row">
                <div className="col-sm-2">
                  <label for="id">Id</label>
                  <input
                    type="text"
                    id="id"
                    className="form-control"
                    value={produto.id}
                    onChange={(e) => setProduto({ ...produto, id: e.target.value })}
                    readonly
                  />
                </div>

                <div className="col-sm-10">
                  <label for="nome">Nome</label>
                  <input type="text" id="nome" className="form-control"
                  value={produto.nome}
                  onChange={(e) => setProduto({ ...produto, nome: e.target.value })} />
                </div>
              </div>
              <div className="row">
                <div className="col-sm-7">
                  <label for="observacao">Observação</label>
                  <input type="observacao" id="observacao" className="form-control"
                  value={produto.observacao}
                  onChange={(e) => setProduto({ ...produto, observacao: e.target.value })} />
                </div>

                <div className="col-sm-5">
                  <label for="valor">Valor</label>
                  <input type="text" id="valor" className="form-control"
                  value={produto.valor}
                  onChange={(e) => setProduto({ ...produto, valor: e.target.value })} />
                </div>
              </div>

              <div className="row">
                <div className="col-sm-7">
                  <label for="quantidadeEstoque">Quantidade</label>
                  <input type="text" id="quantidadeEstoque" className="form-control"
                    value={produto.quantidadeEstoque}
                    onChange={(e) => setProduto({ ...produto, quantidadeEstoque: e.target.value })} />
                  
                </div>

                <div className="col-sm-5">
                  <label for="dataCadastro">Data cadastro</label>
                  <input
                    type="date"
                    id="dataCadastro"
                    className="form-control"
                    value={produto.dataCadastro}
                    onChange={(e) => setProduto({ ...produto, dataCadastro: e.target.value })} />
                </div>
              </div>
            </div>

            {/* Modal footer  */}
            <div className="modal-footer">
              <button
                id="btn-salvar"
                type="button"
                className="btn btn-primary btn-sm"
                onClick={salvar}
              >
                Salvar
              </button>
              <button
                id="btn-cancelar"
                type="button"
                className="btn btn-ligth btn-sm"
                data-bs-dismiss="modal"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
