

const entregas = [ // Isso é um o Array de Objetos (Uma Lista). o Array é defenido por []. e os Objetos defenido por {} //
{id: 1, status: "entregue"},
{id: 2, status: "transito"},
{id: 3, status: "entregue"},
{id: 4, status: "atraso"},
{id: 5, status: "baixado"},
{id: 6, status: "transito"},
{id: 7, status: "entregue"},
{id: 8, status: "atraso"},
{id: 9, status: "baixado"},
] 

function contarPorStatus(status){
  return   entregas.filter(item => item.status === status).length
}
function atualizarDashboard() {
  document.getElementById("total-entregue").textContent = contarPorStatus("entregue");
  document.getElementById("total-transito").textContent = contarPorStatus("transito");
  document.getElementById("total-atrasos").textContent = contarPorStatus("atraso");
  document.getElementById("total-baixados").textContent = contarPorStatus("baixado");
}

document.getElementById("simular").addEventListener("click", function() {

  const statusPossiveis = ["entregue", "transito", "atraso", "baixado"];

  const statusAleatorio = statusPossiveis[
    Math.floor(Math.random() * statusPossiveis.length)
  ];

  entregas.push({
    id: entregas.length + 1,
    status: statusAleatorio
  });

  atualizarDashboard();
});




// Para acessar essa lista depois, usaremos métodos de Array (como filter ou forEach)

// const totalEntregues = entregas.filter(item => item.status === "entregue").length 
//const totalTransito =  entregas.filter(item => item.status === "transito").length
//const totalAtrasos = entregas.filter (item => item.status === "atraso").length
//const totalBaixados = entregas.filter(item => item.status === "baixado").length //
