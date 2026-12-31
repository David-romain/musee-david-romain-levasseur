document.addEventListener("DOMContentLoaded", () => {
  const facade = document.getElementById("facade");
  const entreeButton = document.querySelector(
    '#facade [data-go="entree"]'
  );

  if (!facade || !entreeButton) {
    console.error("Façade ou bouton ENTRÉE introuvable.");
    return;
  }

  entreeButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    facade.classList.add("camera-avance");

    setTimeout(() => {
      facade.classList.remove("camera-avance");
      facade.classList.remove("active");

      const entreeScene = document.getElementById("entree");

      if (entreeScene) {
        entreeScene.classList.add("active");
      }
    }, 1600);
  });
});
