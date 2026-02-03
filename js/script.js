function Criar(){
    const texto = document.createElement("div");
    texto.textContent = "OI BOA NOITE!"

    texto.classList.add("estilo");

    document.body.appendChild(texto);
}

function dark(){
    document.body.classList.add("fundo")
}

function light(){
    document.body.classList.remove("fundo")
}

function darkLight(){
    if(document.body.classList.contains === "dark"){
        document.body.classList.replace("dark", "light");
    }

    else if(document.body.classList.contains === "light"){
         document.body.classList.replace("light", "dark");
    }
    
    else{
        document.body.classList.add("dark");
    }
}