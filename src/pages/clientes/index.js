import "./index.css";

import { useState, useEffect } from "react";
import Cliente from "../../models/Cliente";
import Swal from "sweetalert2";

import clienteService from "../../services/cliente-service";


export default function Clientes() {

  const [clientes, setClientes] = useState([]);
  const [cliente, setCliente] = useState(new Cliente());
  const [modoEdicao, setModoEdicao] = useState(false);

//   Vai executar toda vez que a tela for carregada
  useEffect(() => {

    clienteService
    .obterTodos()
    .then((response) => {
        setClientes(response.data);
    })
    .catch((error) => {
      console.error("Erro ao obter clientes:", error);
    });

  }, []);

  const adicionar = () => {
    setModoEdicao(false);
    limparModal();
  };

  const editar = (e) => {
    setModoEdicao(true);
    let clienteSelecionado = clientes.find((cliente) => cliente.id == e.target.id);

    clienteSelecionado.dataCadastro = clienteSelecionado.dataCadastro.substring(0, 10);
    setCliente(clienteSelecionado);

  }

  const excluir = (e) => {
    let clienteSelecionado  = clientes.find((cliente) => cliente.id == e.target.id);
  
    Swal.fire({
      title: "Deseja excluir o cliente " + clienteSelecionado.nome + "?",
      showCancelButton: true,
      confirmButtonText: "Sim",
      cancelButtonText: "Não",
      showLoaderOnConfirm: true,
      icon: "info"     
    }).then((result) => {
      if (result.isConfirmed) {
        excluirClienteNoBackEnd(clienteSelecionado.id);
      }
    });
  }

  const salvar = () => {

    if(!cliente.nome || !cliente.cpfOuCnpj || !cliente.email){
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Preencha todos os campos obrigatórios. Nome, Cpf ou CNPJ e E-mail.',
      });
      return;
    }

    (modoEdicao)
      ? atualizarClienteNoBackend(cliente) 
      : adicionarClienteNoBackend(cliente)
  };

  const excluirClienteNoBackEnd = (id) => {
    clienteService.excluir(id)
    .then(() => {
      Swal.fire({
        icon: 'success',
        title: `Cliente foi excluído com sucesso!`,
        showConfirmButton: false,
        timer: 5000
      });

      let indice = clientes.findIndex((c) => c.id == id);
      clientes.splice(indice, 1); //Removendo o cliente

      setClientes(lista => [...lista]);  
    });
  }

  const atualizarClienteNoBackend = (cliente) => {
    clienteService.editar(cliente)
    .then(() => {

      Swal.fire({
        icon: 'success',
        title: `Cliente ${cliente.nome} foi atualizado com sucesso!`,
        showConfirmButton: false,
        timer: 5000
      });

      let indice = clientes.findIndex((c) => c.id == cliente.id);
      clientes[indice] = cliente;

      setClientes(lista => [...lista]);  
    });
  };

  const adicionarClienteNoBackend = (cliente) => {
    clienteService.adicionar(cliente)
    .then((response) => {

      Swal.fire({
        icon: 'success',
        title: `Cliente ${cliente.nome} foi adicionado com sucesso!`,
        showConfirmButton: false,
        timer: 5000
      });

      setClientes(lista => [...lista, new Cliente(response.data)]);
      limparModal();
    });
  };

  const limparModal = () => {
    setCliente({
      ...cliente,
      id: '',
      nome: '',
      cpfOuCnpj: '',
      email: '',
      telefone: '',
      dataCadastro: ''
    });
  };

  return (
    <div className="container-fluid bg-custom">
      {/* Titulo  */}
      <div className="row">
        <div className="col-sm-12">
          <h4>Controle de clientes</h4>
          <hr />
        </div>
      </div>

      {/* Botão de adicionar cliente */}
      <div className="row">
        <div className="col sm-3">
          <button id="btn-adicionar" onClick={adicionar} className="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#modal-cliente">
            Adicionar
          </button>
        </div>
      </div>

      {/* Tabela de clientes  */}
      <div className="row mt-3">
        <div className="col-sm-12">
          <table className="table table-bordered table-hover">
            <thead>
              <tr>
                <th>Id</th>
                <th>Nome</th>
                <th>CPF</th>
                <th>Email</th>
                <th>Telefone</th>
                <th>Data cadastro</th>
                <th>Opções</th>
              </tr>
            </thead>
            <tbody>
            {clientes.map((cliente) => (
                <tr key={cliente.id}>
                    <td>{cliente.id}</td>
                    <td>{cliente.nome}</td>
                    <td>{cliente.cpfOuCnpj}</td>
                    <td>{cliente.email}</td>
                    <td>{cliente.telefone}</td>
                    <td>{new Date(cliente.dataCadastro).toLocaleDateString()}</td>
                    <td>
                        <button id={cliente.id} onClick={editar} class="btn btn-outline-primary btn-sm mr-3" data-bs-toggle="modal" data-bs-target="#modal-cliente">Editar</button>
                        <button id={cliente.id} onClick={excluir} class="btn btn-outline-primary btn-sm mr-3">Excluir</button>
                    </td>
                </tr>
            ))};

            </tbody>
          </table>
        </div>
      </div>

      {/* Modal do cliente  */}
      <div className="modal" id="modal-cliente">
        <div className="modal-dialog">
          <div className="modal-content">
            {/* Modal Header  */}
            <div className="modal-header">
              <h4 className="modal-title"> {modoEdicao ? 'Editar': 'Adicionar'} cliente</h4>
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
                    value={cliente.id}
                    onChange={(e) => setCliente({ ...cliente, id: e.target.value })}
                    readonly
                  />
                </div>

                <div className="col-sm-10">
                  <label for="nome">Nome</label>
                  <input type="text" id="nome" className="form-control"
                  value={cliente.nome}
                  onChange={(e) => setCliente({ ...cliente, nome: e.target.value })} />
                </div>
              </div>
              <div className="row">
                <div className="col-sm-7">
                  <label for="email">E-mail</label>
                  <input type="email" id="email" className="form-control"
                  value={cliente.email}
                  onChange={(e) => setCliente({ ...cliente, email: e.target.value })} />
                </div>

                <div className="col-sm-5">
                  <label for="telefone">Telefone</label>
                  <input type="text" id="telefone" className="form-control"
                  value={cliente.telefone}
                  onChange={(e) => setCliente({ ...cliente, telefone: e.target.value })} />
                </div>
              </div>

              <div className="row">
                <div className="col-sm-7">
                  <label for="cpfOuCnpj">CPf ou CNPJ</label>
                  <input type="text" id="cpfOuCnpj" className="form-control"
                    value={cliente.cpfOuCnpj}
                    onChange={(e) => setCliente({ ...cliente, cpfOuCnpj: e.target.value })} />
                  
                </div>

                <div className="col-sm-5">
                  <label for="dataCadastro">Data cadastro</label>
                  <input
                    type="date"
                    id="dataCadastro"
                    className="form-control"
                    value={cliente.dataCadastro}
                    onChange={(e) => setCliente({ ...cliente, dataCadastro: e.target.value })} />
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
