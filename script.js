
let vendas=[];



fetch("vendas.xlsx")

.then(res=>res.arrayBuffer())

.then(data=>{


let workbook =
XLSX.read(data);



let sheet =
workbook.Sheets[
workbook.SheetNames[0]
];



vendas =
XLSX.utils.sheet_to_json(sheet);



carregarDashboard();



});





function carregarDashboard(){



document.getElementById("total").innerHTML =
vendas.length;



let receita =
vendas.reduce((a,b)=>{


return a + Number(
b.sale_price || 0
)


},0);



document.getElementById("receita").innerHTML =
"$ "+receita.toLocaleString();



let modelos={};



vendas.forEach(v=>{


let modelo=v.model;


modelos[modelo]=(modelos[modelo]||0)+1;


});



let carro =
Object.keys(modelos)
.reduce((a,b)=>
modelos[a]>modelos[b]?a:b
);



document.getElementById("carro").innerHTML=
carro;




let cidades={};



vendas.forEach(v=>{


let c=v.city;


cidades[c]=(cidades[c]||0)+1;


});



let cidade =
Object.keys(cidades)
.reduce((a,b)=>
cidades[a]>cidades[b]?a:b
);



document.getElementById("cidade").innerHTML=
cidade;





graficoModelos(modelos);

graficoCidades(cidades);



mostrarTabela();


}




function graficoModelos(data){


new Chart(

document
.getElementById("modelos"),


{

type:"bar",

data:{

labels:Object.keys(data),

datasets:[{

label:"Vendas",

data:Object.values(data),

backgroundColor:"#c90025"

}]


}


}


)


}




function graficoCidades(data){



new Chart(

document.getElementById("cidades"),

{

type:"pie",

data:{


labels:Object.keys(data),


datasets:[{

data:Object.values(data)

}]


}


}


)



}




function mostrarTabela(){


let tabela=
document.getElementById("tabela");



vendas.slice(0,20)
.forEach(v=>{


tabela.innerHTML +=`

<tr>

<td>${v.model}</td>

<td>${v.city}</td>

<td>${v.sale_price}</td>

<td>${v.model_year}</td>

</tr>

`


})


}

