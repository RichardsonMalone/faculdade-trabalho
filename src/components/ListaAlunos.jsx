import CardAluno from "./CardAluno";

function ListaAlunos() {
  const alunos = [
    { id: 1, nome: "Ana Silva"},
    { id: 2, nome: "Bruno Santos"},
    { id: 3, nome: "Carla Souza"},
    { id: 4, nome: "Diego Oliveira"},
  ];

  return (
    <div>
      <h2>Lista de Alunos</h2>
      <div>
        {alunos.map((aluno) => (
          <CardAluno key={aluno.id} aluno={aluno} />
        ))}
      </div>
    </div>
  );
}

export default ListaAlunos;
