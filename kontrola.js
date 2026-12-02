(() => {
  const panelId = 'sk-kontrola-zliav-panel-v1';
  if (document.getElementById(panelId)) return;
  let selected = window.getSelection()?.toString().trim() || '';
  const host = document.createElement('div');
  host.id = panelId;
  host.style.cssText = 'all:initial!important;position:fixed!important;top:10px!important;right:10px!important;z-index:2147483647!important';
  const root = host.attachShadow({mode: 'open'});
  root.innerHTML = `
    <style>
      *{box-sizing:border-box}section{font:15px/1.45 system-ui;color:#172d32;background:white;padding:16px;border:2px solid #16645b;border-radius:12px;width:min(330px,94vw);max-height:92vh;overflow:auto;box-shadow:0 6px 32px #0003}
      h2{font-size:20px;margin:0}p{margin:8px 0}label{display:block;font-weight:600;margin-top:8px}div{display:flex;gap:6px}input,button{font:inherit;padding:5px;border:1px solid #718487;border-radius:5px}input{min-width:0;flex:1}button{cursor:pointer;background:#edf5f2;color:#123e38}footer{display:flex;gap:8px;margin-top:14px}footer button:first-child{background:#145e54;color:white}output{display:block;white-space:pre-line;margin-top:8px}
    </style>
    <section aria-label="Kontrola zľavy"><h2>Kontrola zľavy</h2>
    <p>Označ na stránke jednu hodnotu a pri jej poli klikni na „Použiť výber“. Hodnoty môžeš aj napísať.</p>
    <form></form><output role="status" aria-live="polite"></output></section>`;
  const form = root.querySelector('form');
  const output = root.querySelector('output');
  const fields = ['Pôvodná cena', 'Cena po zľave', 'Uvádzaná zľava (%)'].map((name, i) => {
    const row = document.createElement('div');
    const label = document.createElement('label');
    const input = document.createElement('input');
    const button = document.createElement('button');
    label.textContent = name;
    input.id = label.htmlFor = 'hodnota-' + i;
    input.required = true;
    button.type = 'button';
    button.textContent = 'Použiť výber';
    button.setAttribute('aria-label', name + ' – použiť výber');
    button.onmousedown = e => e.preventDefault();
    button.onclick = () => {
      if (!selected) {
        output.textContent = 'Najprv označ hodnotu na stránke alebo ju napíš.';
        return;
      }
      input.value = selected;
      selected = '';
      output.textContent = '';
    };
    row.append(input, button);
    form.append(label, row);
    return input;
  });
  const actions = document.createElement('footer');
  actions.innerHTML = '<button type="submit">Prepočítať</button><button type="button">Zavrieť</button>';
  form.append(actions);
  document.documentElement.append(host);
  function remember() {
    const selection = window.getSelection();
    if (selection?.toString().trim() && !host.contains(selection.anchorNode) && !root.contains(selection.anchorNode))
      selected = selection.toString().trim();
  }
  document.addEventListener('selectionchange', remember);
  actions.lastChild.onclick = () => {
    document.removeEventListener('selectionchange', remember);
    host.remove();
  };
  form.oninput = () => { output.textContent = ''; };

  function parse(raw, percent) {
    let value = raw.trim();
    if (percent) value = value.replace(/^[-−–]\s*/, '').replace(/\s*%$/, '');
    else value = value.replace(/^(EUR|€|USD|\$|CZK|Kč|GBP|£)\s*|\s*(EUR|€|USD|\$|CZK|Kč|GBP|£)$/gi, '');
    // Medzery oddeľujú tisíce. Pri kombinácii bodky a čiarky musí sedieť celé zoskupenie.
    if (/^\d{1,3}([ \u00a0\u202f]\d{3})+([.,]\d{1,2})?$/.test(value)) value = value.replace(/\s/g, '');
    if (/^\d{1,3}(,\d{3})+\.\d{1,2}$/.test(value)) value = value.replace(/,/g, '');
    if (/^\d{1,3}(\.\d{3})+,\d{1,2}$/.test(value)) value = value.replace(/\./g, '');
    if (!/^\d+([.,]\d{1,2})?$/.test(value)) throw Error('Označ iba jednu hodnotu. Príklad ceny: 1 299,90 €. Príklad zľavy: −20 %.');
    const [whole, fraction = ''] = value.split(/[.,]/);
    const units = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
    if (!Number.isSafeInteger(units) || units > 900000000000) throw Error('Hodnota je príliš veľká.');
    return {units, digits: fraction.length};
  }
  const fmt = n => n.toLocaleString('sk-SK', {maximumFractionDigits: 2});
  form.onsubmit = e => {
    e.preventDefault();
    try {
      const [old, current, discount] = fields.map((field, i) => parse(field.value, i === 2));
      if (!old.units || discount.units > 10000) throw Error('Pôvodná cena musí byť vyššia ako nula a zľava musí byť v rozsahu 0 až 100 %.');
      const actual = 100 * (old.units - current.units) / old.units;
      const expected = Math.floor((old.units * (10000 - discount.units) + 5000) / 10000);
      const rounded = Math.round(actual * 10 ** discount.digits) / 10 ** discount.digits;
      let verdict = 'Nesúlad';
      if (current.units === expected) verdict = 'Zľava sedí';
      else if (current.units <= old.units && rounded === discount.units / 100) verdict = 'Sedí po zaokrúhlení percenta';
      output.textContent = verdict + '\nSkutočná zľava: ' + fmt(actual) + ' %\nCena podľa uvádzanej zľavy: ' + fmt(expected / 100) + '\nZobrazená cena: ' + fmt(current.units / 100);
    } catch (error) {
      output.textContent = error.message;
    }
  };
})();
