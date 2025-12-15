fetch("api/ventes.php")
  .then(response => response.json())
  .then(data => {
    document.getElementById("nbVentes").innerText = data.total_ventes;
    document.getElementById("montantTotal").innerText = data.montant_total + " FCFA";
  });
