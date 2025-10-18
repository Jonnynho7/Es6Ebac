const alunos = [
    {nome: 'Giovanna', nota: 9},
    {nome: 'Alberto', nota: 4},
    {nome: 'Caio', nota: 6},
    {nome: 'Henrique', nota: 5},
    {nome: 'Andradina', nota: 7},
]

function filtrarAprovados(lista)  {
    return lista.filter(aluno => aluno.nota >= 6)
}
const aprovados = filtrarAprovados(alunos)

console.log(aprovados)