// Chargement du fichier ventes.json
fetch('./json/librairie_du_lac_ventes_2026.json') .then(response => 
    {
        return response.json();
    })
    .then(donneesVentes => 
    {
        // 1. Extraction des 12 mois (pour l'axe horizontal X)
        const mois = donneesVentes
            .filter(item => item.categorie === "Romans")
            .map(item => item.mois);

        // 2. Extraction des montants pour le Livre 1 (Romans) et le Livre 2 (BD)
        const dataLivre1 = donneesVentes
            .filter(item => item.categorie === "Romans")
            .map(item => item.montant);

        const dataLivre2 = donneesVentes
            .filter(item => item.categorie === "BD")
            .map(item => item.montant);

        new Chart(document.getElementById('graphique1'), {
            type: 'line',
            data: 
            {
                labels: mois,
                datasets: [{
                    label: 'Romans',
                    data: dataLivre1,
                    borderColor: 'rgb(54, 162, 235)',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    tension: 0.2
                }]
            }
        });

        new Chart(document.getElementById('graphique2'), {
            type: 'line',
            data: {
                labels: mois,
                datasets: [{
                    label: 'BD',
                    data: dataLivre2,
                    borderColor: 'rgb(255, 99, 132)',
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    tension: 0.2
                }]
            }
        });
    });