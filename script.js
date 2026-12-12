/* ==========================================================
<<<<<<< HEAD
   PARTIE C : ajouter et supprimer une tâche
   Branche : feature/javascript
   ========================================================== */

const taskInput = document.getElementById("task-input"); // récupère le champ de saisie grâce à son id (contrat HTML)
const addBtn = document.getElementById("add-btn"); // récupère le bouton "Ajouter"
const taskList = document.getElementById("task-list"); // récupère la liste <ul> où s'affichent les tâches

// Fabrique l'élément <li> d'une tâche à partir de son texte
function createTaskElement(text) { // déclare la fonction, "text" est le texte de la tâche
  const li = document.createElement("li"); // crée un <li> vide en mémoire (pas encore visible)
  li.className = "task"; // lui donne la classe "task", utilisée par le CSS

  const span = document.createElement("span"); // crée un <span> qui contiendra le texte de la tâche
  span.textContent = text; // met le texte en texte brut : du HTML saisi par l'utilisateur ne sera pas interprété (plus sûr)

  const deleteBtn = document.createElement("button"); // crée le bouton de suppression
  deleteBtn.className = "delete-btn"; // lui donne la classe "delete-btn" (CSS et détection du clic)
  deleteBtn.textContent = "Supprimer"; // écrit le libellé du bouton

  li.appendChild(span); // place le texte dans le <li>
  li.appendChild(deleteBtn); // place le bouton dans le <li>, après le texte
  return li; // renvoie le <li> terminé à celui qui a appelé la fonction
} // fin de createTaskElement

// Ajoute une tâche si le champ n'est pas vide
function addTask() { // déclare la fonction appelée au clic sur "Ajouter" ou sur Entrée
  const text = taskInput.value.trim(); // lit le champ et enlève les espaces au début et à la fin

  if (text === "") { // si le champ est vide (ou ne contient que des espaces)
    taskInput.classList.add("invalid"); // ajoute la classe "invalid" : le CSS met la bordure en rouge
    taskInput.placeholder = "Écris une tâche avant d'ajouter"; // change le message d'aide dans le champ
    taskInput.focus(); // remet le curseur dans le champ
    return; // sort de la fonction : rien n'est ajouté
  } // fin du if

  taskList.appendChild(createTaskElement(text)); // crée le <li> et l'ajoute à la fin de la liste (il devient visible)
  taskInput.value = ""; // vide le champ pour la prochaine tâche
  taskInput.placeholder = "Nouvelle tâche"; // remet le message d'aide normal
  taskInput.focus(); // remet le curseur dans le champ pour enchaîner
} // fin de addTask

// Supprime une tâche quand on clique sur son bouton "Supprimer"
function deleteTask(event) { // "event" décrit le clic reçu (qui a été cliqué, où, etc.)
  if (event.target.classList.contains("delete-btn")) { // vérifie que l'élément cliqué est bien un bouton "Supprimer"
    event.target.closest("li").remove(); // remonte jusqu'au <li> parent du bouton et le retire de la page
  } // fin du if
} // fin de deleteTask

addBtn.addEventListener("click", addTask); // au clic sur "Ajouter", exécute addTask

taskInput.addEventListener("keydown", function (event) { // quand une touche est pressée dans le champ
  if (event.key === "Enter") { // si c'est la touche Entrée
    addTask(); // même effet qu'un clic sur "Ajouter"
  } // fin du if
}); // fin de l'écouteur du clavier

taskInput.addEventListener("input", function () { // quand le contenu du champ change (l'utilisateur tape)
  taskInput.classList.remove("invalid"); // retire le style d'erreur dès qu'il recommence à écrire
}); // fin de l'écouteur de saisie

taskList.addEventListener("click", deleteTask); // un seul écouteur sur la liste : il voit les clics de tous les <li>, même ceux créés plus tard
=======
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
>>>>>>> main
