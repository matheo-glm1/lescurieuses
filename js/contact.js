document.addEventListener('DOMContentLoaded', () => {

  // Tabs
  const activateTab = (name) => {
    const btn = document.querySelector('.tab-btn[data-tab="' + name + '"]');
    const panel = document.getElementById('tab-' + name);
    if (!btn || !panel) return;
    document.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    panel.classList.add('active');
  };
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  // Forms
  // Les demandes sont envoyées par FormSubmit (formsubmit.co) directement sur CONTACT_EMAIL.
  // Au tout premier envoi, FormSubmit envoie un email d'activation à cette adresse : il faut cliquer sur le lien.
  // Conseil sécurité : une fois activé, FormSubmit fournit un identifiant aléatoire à utiliser
  // à la place de l'adresse email dans FORM_ENDPOINT (l'adresse n'apparaît alors plus dans le code).
  const CONTACT_EMAIL = 'lescurieuses2026@gmail.com';
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + CONTACT_EMAIL;
  const FORM_SUBJECTS = {
    etablissement: "Demande d'intervention",
    partenaire: 'Demande de partenariat',
    intervenir: 'Candidature intervenant.e'
  };
  const MIN_FILL_MS = 3000;        // un humain met plus de 3 s à remplir un formulaire
  const COOLDOWN_MS = 60 * 1000;   // 1 envoi par minute et par navigateur
  const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;
  const pageLoadedAt = Date.now();

  // Nettoyage : retire les caractères de contrôle (sauf retours à la ligne) et les espaces superflus
  const clean = (v) => String(v).replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();

  ['etablissement', 'partenaire', 'intervenir'].forEach(id => {
    const form = document.getElementById('form-' + id);
    const success = document.getElementById('success-' + id);
    if (!form || !success) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const raw = new FormData(form);

      // Anti-spam : champ piège rempli ou envoi trop rapide → on fait semblant d'accepter
      const isBot = clean(raw.get('_honey') || '') !== '' || (Date.now() - pageLoadedAt) < MIN_FILL_MS;

      // Anti-abus : limite d'envoi
      let last = 0;
      try { last = parseInt(localStorage.getItem('lc_last_submit') || '0', 10) || 0; } catch (_) {}
      if (!isBot && Date.now() - last < COOLDOWN_MS) {
        alert('Merci de patienter une minute avant un nouvel envoi.');
        return;
      }

      // Reconstruction des données : uniquement les champs du formulaire, nettoyés et bornés
      const data = new FormData();
      for (const [key, value] of raw.entries()) {
        if (key.startsWith('_') || typeof value !== 'string') continue;
        const field = form.elements.namedItem(key);
        const max = field && field.maxLength > 0 ? field.maxLength : 2000;
        data.append(key, clean(value).slice(0, max));
      }
      const email = data.get('email') || '';
      if (!EMAIL_RE.test(email)) {
        alert('Adresse email invalide.');
        return;
      }
      data.append('formulaire', FORM_SUBJECTS[id]);
      data.append('_subject', FORM_SUBJECTS[id] + ' — site Les Curieuses');
      data.append('_template', 'table');
      data.append('_captcha', 'false');
      data.append('_honey', '');
      data.append('_replyto', email);

      const fields = [...form.children].filter(child => child !== success);
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      // Confirmation affichée tout de suite ; l'envoi se termine en arrière-plan.
      fields.forEach(child => { child.style.display = 'none'; });
      success.style.display = 'block';
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });

      if (isBot) return;

      try {
        // keepalive : l'envoi continue même si le visiteur quitte la page
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' },
          keepalive: true,
          credentials: 'omit',
          referrerPolicy: 'strict-origin-when-cross-origin'
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || json.success === 'false' || json.success === false) throw new Error(json.message || res.status);
        try { localStorage.setItem('lc_last_submit', String(Date.now())); } catch (_) {}
      } catch (err) {
        // En cas d'échec, on réaffiche le formulaire rempli pour que rien ne soit perdu
        console.error('Envoi du formulaire échoué :', err && err.message);
        success.style.display = 'none';
        fields.forEach(child => { child.style.display = ''; });
        alert("L'envoi a échoué. Vous pouvez réessayer ou nous écrire directement à " + CONTACT_EMAIL);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Hash navigation (contact.html#partenaire) — liste blanche, pas d'injection de sélecteur
  const openTabFromHash = () => {
    const hash = window.location.hash.slice(1);
    if (hash !== 'partenaire' && hash !== 'intervenir') return false;
    activateTab(hash);
    return true;
  };
  openTabFromHash();
  // Lien du pied de page cliqué alors qu'on est déjà sur la page contact
  window.addEventListener('hashchange', () => {
    if (openTabFromHash()) document.getElementById(window.location.hash.slice(1)).scrollIntoView();
  });
});
