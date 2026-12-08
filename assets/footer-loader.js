(function () {
  var FOOTER_COMPONENT_PATH = "/components/footer.html";

  function loadFooter() {
    fetch(FOOTER_COMPONENT_PATH)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Impossibile caricare il componente footer");
        }
        return response.text();
      })
      .then(function (html) {
        if (document.querySelector("[data-the-crew-footer]")) return;

        var mount = document.createElement("div");
        mount.setAttribute("data-the-crew-footer", "true");
        mount.innerHTML = html;
        document.body.appendChild(mount);

        var logo = mount.querySelector(".crew-footer-brand img");
        if (logo) logo.setAttribute("src", "/assets/images/the-crew-logo.svg");

        var brand = mount.querySelector(".crew-footer-brand");
        if (brand) brand.setAttribute("href", "/index.html");
      })
      .catch(function (error) {
        console.error("Errore footer-loader:", error);
      });
  }

  document.addEventListener("DOMContentLoaded", loadFooter);
})();
