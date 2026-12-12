/* ==========================================================
   PARTIE D : marquer une tâche comme terminée
   Branche : feature/js-done
   ========================================================== */

// Ajoute ou retire la classe "done" quand on clique sur le texte d'une tâche
function toggleDone(event) { // "event" décrit le clic reçu
  if (event.target.tagName === "SPAN") { // vérifie que l'élément cliqué est le texte (<span>) et non le bouton Supprimer
    event.target.closest("li").classList.toggle("done"); // remonte au <li> parent : ajoute "done" s'il ne l'a pas, la retire sinon
  } // fin du if
} // fin de toggleDone

document.getElementById("task-list").addEventListener("click", toggleDone); // un écouteur sur la liste : il voit les clics de toutes les tâches, même celles ajoutées plus tard
