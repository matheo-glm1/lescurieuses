// Shared nav HTML — injected by each page
const NAV_HTML = `
<nav id="navbar">
  <a href="./" class="nav-logo">Les Curieuses</a>
  <ul class="nav-links" id="nav-links">
    <li><a href="./">Accueil</a></li>
    <li><a href="programme">Le programme</a></li>
    <li><a href="equipe">L'équipe</a></li>
    <li><a href="impact">Notre impact</a></li>
    <li><a href="contact" class="nav-cta">Nous rejoindre</a></li>
  </ul>
  <button class="burger" id="burger" aria-label="Menu" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
</nav>`;

const FOOTER_HTML = `
<footer>
  <div class="footer-top">
    <div>
      <div class="footer-logo">Les Curieuses <span>✦</span></div>
    </div>
    <div class="footer-col">
      <h4>Programme</h4>
      <ul>
        <li><a href="programme">Comment ça marche</a></li>
        <li><a href="programme#leviers">Nos 3 leviers</a></li>
        <li><a href="programme#domaines">Les domaines</a></li>
        <li><a href="programme#modele">Notre modèle</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>À propos</h4>
      <ul>
        <li><a href="equipe">L'équipe</a></li>
        <li><a href="impact">Notre impact</a></li>
        <li><a href="impact#chiffres">Les chiffres</a></li>
        <li><a href="impact#enquete">Notre enquête</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Rejoindre</h4>
      <ul>
        <li><a href="contact">Accueillir une intervention</a></li>
        <li><a href="contact#partenaire">Devenir partenaire</a></li>
        <li><a href="contact#intervenir">Intervenir</a></li>
        <li><a href="mailto:lescurieuses2026@gmail.com">Contact direct</a></li>
        <li><a href="https://www.instagram.com/lescurieuses_/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p class="footer-copy">© ${new Date().getFullYear()} Les Curieuses. Association loi 1901, RNA W601009497. Tous droits réservés.</p>
    <div class="footer-legal">
      <a href="mentions-legales">Mentions légales</a>
      <a href="confidentialite">Politique de confidentialité</a>
    </div>
  </div>
</footer>`;

document.getElementById('nav-placeholder').innerHTML = NAV_HTML;
document.getElementById('footer-placeholder').innerHTML = FOOTER_HTML;
