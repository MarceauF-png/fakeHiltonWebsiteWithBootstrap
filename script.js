// On attend que le DOM soit chargé
document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form"); // sélectionne le formulaire

    form.addEventListener("submit", function(event) {
        event.preventDefault(); // empêche l'envoi réel du formulaire

        // Récupération des valeurs
        const firstName = document.getElementById("firstName").value.trim();
        const lastName = document.getElementById("lastName").value.trim();
        const checkin = document.getElementById("checkin").value;

        // Vérification simple
        if (!firstName || !lastName || !checkin) {
            alert("Veuillez remplir tous les champs obligatoires !");
            return;
        }

        // Message de confirmation
        alert(`Merci ${firstName} ${lastName} ! Votre réservation pour le ${checkin} a été prise en compte.`);

        // Ici tu pourrais éventuellement envoyer le formulaire via fetch/AJAX
        // form.submit(); // si tu veux envoyer le formulaire normalement
    });
});
