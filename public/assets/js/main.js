const input = document.getElementById("search");
const result = document.getElementById("result");

function showResult(message, type){
    result.innerHTML = message;
    result.className = `result ${type}`;
}

async function handleCEPSearch(){
    const rawCep = input.value.trim().replace(/\D/g,"");
    if(rawCep.length != 8){
        showResult("cep invalido por quantidade de caracteres", "erro");
    }else{
        showResult("consultando...", "loading"); 
        const response = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
        if(!response.ok){
           showResult("falha no serviço", "erro"); 
        }else{
            const data = await response.json();
            if(data.erro){
                showResult("falha no serviço", "erro"); 
            }else{
            const message = `<p><strong> CEP: </strong>${data.cep || "-"} </p>
                            <p><strong> logradouro: </strong>${data.logradouro || "-"} </p>
                            <p><strong> complemento: </strong>${data.complemento || "-"} </p>
                            <p><strong> bairro: </strong>${data.bairro || "-"} </p>
                            <p><strong> cidade: </strong>${data.localidade || "-"} </p>
                            <p><strong> UF: </strong>${data.uf || "-"} </p>
                            <p><strong> estado: </strong>${data.estado || "-"} </p>
                            <p><strong> região: </strong>${data.regiao || "-"} </p>
                            <p><strong> DDD: </strong>${data.ddd || "-"} </p>`
            showResult(message,"sucess")
            }
        }
    }

}

input.addEventListener("keydown", function(event){
    if (event.key == "Enter"){
        handleCEPSearch();
    }
});
input.addEventListener("input",function(){
    if(!input.value.trim()){
        result.innerHTML = "";
        result.className = "result";
    }
} );