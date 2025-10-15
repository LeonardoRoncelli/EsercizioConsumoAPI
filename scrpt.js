const API_URL = "https://api.restful-api.dev/objects";
const result = document.getElementById("result"); // div dove verranno mostrati i risultati
const loadBtn = document.getElementById("loadBtn"); // pulsante per caricare i dati

const addBtn = document.createElement("button"); ///pulsante aggiungi prodotto
addBtn.id = "addBtn";               
addBtn.textContent = "Aggiungi Prodotto";

document.body.insertBefore(addBtn, result);


loadBtn.addEventListener("click", caricaDati);     // carica i dati da api
addBtn.addEventListener("click", aggiungiProdotto); //aggiunge nuovo prodotto

function caricaDati() {

  result.innerHTML = "<p>Caricamento...</p>";


  const requestOptions = {
    method: "GET",  
    redirect: "follow" 
  };

 
  fetch(API_URL, requestOptions)
    .then(response => {
      // se risposta non è ok genera un errore
      if (!response.ok) throw new Error("Errore nel caricamento API");
      return response.text();
    })
    .then(text => {
      const data = JSON.parse(text);

      result.innerHTML = "";

      data.slice(0, 8).forEach(d => {
        // crea un nuovo elemento div per ogni oggetto
        const div = document.createElement("div");
        div.className = "card";

        // riempie il div con nome e ID del dispositivo
        div.innerHTML = `
          <h3>${d.name || "Senza nome"}</h3>
          <p>ID: ${d.id}</p>
        `;

        result.appendChild(div);
      });
    })
    .catch(error => {
      result.innerHTML = `<p style="color:red;">Errore: ${error.message}</p>`;
    });
}

function aggiungiProdotto() {
  const nome = prompt("Inserisci il nome del nuovo prodotto:");
  if (!nome) return; 

  const nuovoProdotto = {
    id: Date.now(),
    name: nome      
  };

  const div = document.createElement("div");
  div.className = "card";

  div.innerHTML = `
    <h3>${nuovoProdotto.name}</h3>
    <p>ID: ${nuovoProdotto.id}</p>
  `;
  result.appendChild(div);
}
