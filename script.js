document.getElementById("year").textContent = new Date().getFullYear();

function handleSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("status");

  // Ici on simule l’envoi (gratuit). Plus tard, on branchera un vrai formulaire.
  status.textContent = `Merci ${name} — message bien enregistré. Je te recontacte très vite.`;

  // Reset
  event.target.reset();
  return false;
}