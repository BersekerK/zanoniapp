const materialsContainer = document.getElementById('materials');
const previewEl = document.getElementById('preview');
const siteInput = document.getElementById('site');
const sendBtn = document.getElementById('send');
const jobInput = document.getElementById('job');
const contactEmail = document.getElementById('contactEmail');
const urgencySelect = document.getElementById('urgency');
const catalogSearch = document.getElementById('catalogSearch');

// Destinatario preimpostato (modifica qui se necessario)
const DEFAULT_RECIPIENT = 'vergomartin@gmail.com';
contactEmail.value = DEFAULT_RECIPIENT;
contactEmail.readOnly = true;

// Forza il valore del nome cantiere in maiuscolo mentre l'utente scrive
siteInput.addEventListener('input', () => {
	const pos = siteInput.selectionStart;
	siteInput.value = siteInput.value.toUpperCase();
	// cerca di mantenere la posizione del cursore
	siteInput.setSelectionRange(pos, pos);
    // abilita/disabilita il pulsante Invia solo se c'è un nome cantiere
    if (sendBtn) sendBtn.disabled = siteInput.value.trim().length === 0;
});

// Example materials catalog with codes
const CATALOG = [

  { id: '1900.07', name: 'PRESSACAVO PASSO PG7', code: '1900.07' },
  { id: '1900.09', name: 'PRESSACAVO PASSO PG9', code: '1900.09' },
  { id: '1900.11', name: 'PRESSACAVO PASSO PG11', code: '1900.11' },
  { id: '1900.13', name: 'PRESSACAVO PASSO PG13,5', code: '1900.13' },
  { id: '1900.16', name: 'PRESSACAVO PASSO PG16', code: '1900.16' },
  { id: '1900.21', name: 'PRESSACAVO PASSO PG21', code: '1900.21' },
  { id: '1900.29', name: 'PRESSACAVO PASSO PG29', code: '1900.29' },
  { id: '1900.M16', name: 'PRESSACAVO M16X1,5 GRIGIO CHIARO', code: '1900.M16' },
  { id: '1900.M20', name: 'PRESSACAVO M20X1,5 GRIGIO CHIARO', code: '1900.M20' },
  { id: '1910.M25', name: 'PRESS. M25X1,5 RID. SERR. CAVO GR.CH', code: '1910.M25' },
  { id: '1900.M32', name: 'PRESSACAVO M32X1,5 GRIGIO CHIARO', code: '1900.M32' },
  { id: '2900.M16N', name: 'PRESSACAVO OTTONE NICH. M16X1,5 IP68', code: '2900.M16N' },
  { id: '2900.M20N', name: 'PRESSACAVO OTTONE NICH. M20X1,5 IP68', code: '2900.M20N' },
  { id: '2900.M25N', name: 'PRESSACAVO OTTONE NICH. M25X1,5 IP68', code: '2900.M25N' },
  { id: '1143.M16', name: 'CONTRODADO CON COLL. M16X1,5 GR.C', code: '1143.M16' },
  { id: '1143.M20', name: 'CONTRODADO CON COLL. M20X1,5 GR.C', code: '1143.M20' },
  { id: '1143.M25', name: 'CONTRODADO CON COLL. M25X1,5 GR.C', code: '1143.M25' },
  { id: 'RT386621', name: 'GHIERA OTTONE PG7', code: 'RT386621' },
  { id: 'RT386622', name: 'GHIERA OTTONE PG9', code: 'RT386622' },
  { id: 'RT386623', name: 'GHIERA METAL OTT. NICHELATO PG11', code: 'RT386623' },
  { id: 'RT386624', name: 'GHIERA OTTONE PG13,5', code: 'RT386624' },
  { id: 'RT386625', name: 'GHIERA METAL OTT. NICHELATO PG16', code: 'RT386625' },
  { id: 'RT386626', name: 'GHIERA METAL OTT. NICHELATO PG21', code: 'RT386626' },
  { id: 'RT386627', name: 'GHIERA METAL OTT. NICHELATO PG29', code: 'RT386627' },
  { id: 'RT386631', name: 'GHIERE OTTONE M16X1,5', code: 'RT386631' },
  { id: 'RT386632', name: 'GHIERE OTTONE M20X1,5', code: 'RT386632' },
  { id: 'RT386633', name: 'GHIERE OTTONE M25X1,5', code: 'RT386633' },
  { id: 'RT386634', name: 'GHIERE OTTONE M32X1,5', code: 'RT386634' },
  { id: 'RT386635', name: 'GHIERE OTTONE M40X1,5', code: 'RT386635' },
  { id: 'RT386636', name: 'GHIERA OTTONE FILETTO ISO M50X1,5', code: 'RT386636' },
  { id: '1053M16', name: 'TAPPO POLIAMMIDE PASSO M16', code: '1053M16' },
  { id: '1053M20', name: 'TAPPO POLIAMMIDE PASSO M20', code: '1053M20' },
  { id: '1053M25', name: 'TAPPO POLIAMMIDE PASSO M25', code: '1053M25' },
  { id: 'RT86471', name: 'TAPPO M16 METALLO', code: 'RT86471' },
  { id: 'RT86472', name: 'TAPPO M20 METALLO', code: 'RT86472' },
  { id: 'RT86473', name: 'TAPPO M25 METALLO', code: 'RT86473' },
  { id: 'RT86465', name: 'TAPPO PG16 METALLO', code: 'RT86465' },
  { id: 'RT86466', name: 'TAPPO PG21 METALLO', code: 'RT86466' },

  { id: 'RT82042', name: 'RACC. METAL ISO M16 GUAINA PN12', code: 'RT82042' },
  { id: 'RT82043', name: 'RACC. METAL ISO M20 GUAINA PN12', code: 'RT82043' },
  { id: 'RT82044', name: 'RACC. METAL ISO M20 GUAINA PN16', code: 'RT82044' },
  { id: 'RT82045', name: 'RACC. METAL ISO M25 GUAINA PN21', code: 'RT82045' },
  { id: 'RT82046', name: 'RACCORDO MET ISO M32 GUAINA PN27', code: 'RT82046' },
  { id: 'RT82048', name: 'RACCORDO MET ISO M50 GUAINA PN40', code: 'RT82048' },
  { id: 'RT82025', name: 'RACC.AM-MF OTT.DIR.12 PG11', code: 'RT82025' },
  { id: 'RT82029', name: 'RACC.AM-MF OTT.DIR.16 PG16', code: 'RT82029' },
  { id: 'RT82030', name: 'RACC. AM-MF OTT. DIR.21 PG21', code: 'RT82030' },
  { id: 'RT82009', name: 'RACCORDO AM-MF OTT. DIR. 40-1-1/2', code: 'RT82009' },
  { id: 'RT82342', name: 'RACC. METAL 90° ISO M16 D=12', code: 'RT82342' },
  { id: 'RT82343', name: 'RACC. METAL 90° ISO M20 D=12', code: 'RT82343' },
  { id: 'RT82344', name: 'RACC. METAL 90° ISO M20 D=16', code: 'RT82344' },
  { id: 'RT82345', name: 'RACC. METAL 90° ISO M25 D=21', code: 'RT82345' },
  { id: 'RTTKM32', name: 'RACC. TILOK TUBO/SCATOLA D.32', code: 'RTTKM32' },
  { id: 'RT82324', name: 'CURVA PG11 D12', code: 'RT82324' },
  { id: 'RT82327', name: 'CURVA PG16 D16', code: 'RT82327' },
  { id: 'RT82328', name: 'CURVA PG21 D21', code: 'RT82328' },
  { id: 'RT382862', name: 'COLLARE CON FILETTO M6 X TAZ 20', code: 'RT382862' },
  { id: 'RT382863', name: 'COLLARE CON FILETTO M6 X TAZ 25', code: 'RT382863' },
  { id: 'RT382864', name: 'COLLARE CON FILETTO M6 X TAZ 32', code: 'RT382864' },
  { id: 'RT382865', name: 'COLLARE CON FILETTO M6 X TAZ 40', code: 'RT382865' },
  { id: 'CLK16X', name: 'COLLARE CLIKO ACCIAIO DIAM. 16 INOX', code: 'CLK16X' },
  { id: 'CLK20X', name: 'COLLARE CLIKO ACCIAIO DIAM. 20 INOX', code: 'CLK20X' },
  { id: 'CLK25X', name: 'COLLARE CLIKO ACCIAIO DIAM. 25 INOX', code: 'CLK25X' },
  
  { id: '17520099', name: 'OLFLEX SMART 108 2X0,5', code: '17520099' },
  { id: '17530099', name: 'OLFLEX SMART 108 3X0,5', code: '17530099' },
  { id: '17540099', name: 'OLFLEX SMART 108 4X0,5', code: '17540099' },
  { id: '1136752', name: 'OLFLEX CLASSIC 115 CY 2X0,5', code: '1136752' },
  { id: '1136753', name: 'OLFLEX CLASSIC 115 CY 3X0,5', code: '1136753' },
  { id: '1136754', name: 'OLFLEX CLASSIC 115 CY 4X0,5', code: '1136754' },
  { id: '9101007', name: 'CAVO 7G1 OLFLEX 110FR 450/750V', code: '9101007' },
  { id: '9101010', name: 'CAVO 10G1 OLFLEX 110FR 450/750V', code: '9101010' },
  { id: '9101504', name: 'CAVO 4G1,5 OLFLEX 110FR 450/750V', code: '9101504' },
  { id: '9102504', name: 'CAVO 4G2,5 OLFLEX 110FR 450/750V', code: '9102504' },
  { id: 'MCT18R', name: 'FASCETTA MCT18R 2,5X100 PA66MP BL', code: 'MCT18R' },
  { id: 'MCT30R', name: 'FASCETTA MCT30R 3,5X150 PA66MP BL', code: 'MCT30R' },
  { id: 'MCT50R', name: 'FASCETTA MCT50R 4,6X200 PA66MP BL', code: 'MCT50R' },
  { id: '9101503', name: 'OLFLEX 3G1,5', code: '9101503' },
  { id: '1900.M40', name: 'PRESSACAVO M40X1,5 GRIGIO CHIARO', code: '1900.M40' },
  { id: '1053M32', name: 'TAPPO POLIAMMIDE PASSO M32', code: '1053M32' },
  { id: 'RT82031', name: 'RACC. AM-MF OTT.DIR.27 PG29', code: 'RT82031' },
  { id: 'GBS095MNE', name: 'TERMORESTRINGENTE', code: 'GBS095MNE' },
  { id: 'GBS048MNE', name: 'TERMORESTRINGENTE', code: 'GBS048MNE' },
  { id: 'GBS032MNE', name: 'TERMORESTRINGENTE', code: 'GBS032MNE' },
  { id: 'GBS024MNE', name: 'TERMORESTRINGENTE', code: 'GBS024MNE' },
  { id: 'SIL4G1,5', name: 'CAVO SILICONE 4G1,5', code: 'SIL4G1,5' },
  { id: 'SIL7G1,5', name: 'CAVO SILICONE 7G1,5', code: 'SIL7G1,5' },
  { id: 'SIL3G1,5', name: 'CAVO SILICONE 3G1,5', code: 'SIL3G1,5' },
  { id: '1X1_6KV', name: 'CAVO SILICONE 1x1', code: '1X1_6KV' }

];

function renderCatalog() {
	materialsContainer.innerHTML = '';
	CATALOG.forEach(item => {
		const row = document.createElement('div');
    row.className = 'material-row';

    row.innerHTML = `
      <div class="checkbox-cell"><input type="checkbox" data-id="${item.id}" /></div>
      <div class="mat-name">${item.name}</div>
      <input type="number" class="qty" min="0" value="0" data-id="${item.id}" />
      <span class="code">${item.code}</span>
    `;

    materialsContainer.appendChild(row);
    setupRowBehavior(item.id);
	});
}

function filterCatalog(q) {
    const s = (q || '').trim().toLowerCase();
    document.querySelectorAll('.material-row').forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = s === '' || text.includes(s) ? '' : 'none';
    });
}

function setupRowBehavior(id) {
    const checkbox = document.querySelector(`input[type=checkbox][data-id="${id}"]`);
    const qtyInput = document.querySelector(`input.qty[data-id="${id}"]`);
    const row = checkbox ? checkbox.closest('.material-row') : null;
    if (!checkbox || !qtyInput || !row) return;

    // by default qty is disabled until checked
    qtyInput.disabled = true;

    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            row.classList.add('selected');
            qtyInput.disabled = false;
            if (Number(qtyInput.value) <= 0) qtyInput.value = 1;
        } else {
            row.classList.remove('selected');
            qtyInput.disabled = true;
            qtyInput.value = 0;
        }
        updatePreview();
    });

    // make pressing qty update preview
    qtyInput.addEventListener('input', updatePreview);
}

function collectOrder() {
	const site = siteInput.value.trim();
	const job = jobInput ? jobInput.value.trim() : '';
	const toEmail = contactEmail.value.trim();
	const urgency = urgencySelect.value;

	const items = [];
	CATALOG.forEach(it => {
		const checkbox = document.querySelector(`input[type=checkbox][data-id="${it.id}"]`);
		const qtyInput = document.querySelector(`input.qty[data-id="${it.id}"]`);
		const qty = Number(qtyInput.value) || 0;
		if (checkbox.checked && qty > 0) {
			items.push({ id: it.id, name: it.name, code: it.code, qty });
		}
	});

	return { site, job, toEmail, urgency, items };
}


function buildEmailContent(order) {
	const lines = [];
	lines.push(`Ordine materiali per: ${order.site || '<non specificato>'}`);
	if (order.job) lines.push(`Commessa: ${order.job}`);
	lines.push(`Urgenza: ${order.urgency}`);
	lines.push('');
	lines.push('Dettaglio materiali:');
	lines.push('');
	order.items.forEach((it, idx) => {
		lines.push(`${idx + 1}. ${it.name} — Codice: ${it.code} — Quantità: ${it.qty}`);
	});
	lines.push('');
	lines.push('---');
	lines.push('Generato da ZanoniApp');
	return lines.join('\n');
}

function updatePreview() {
	const order = collectOrder();
	if (order.items.length === 0) {
		previewEl.textContent = 'Nessun materiale selezionato.';
		return;
	}
	previewEl.textContent = buildEmailContent(order);
}

document.getElementById('previewBtn').addEventListener('click', e => {
	updatePreview();
});

document.getElementById('send').addEventListener('click', async e => {
	const order = collectOrder();
	if (order.items.length === 0) { alert('Seleziona almeno un materiale con quantità > 0'); return; }

	const payload = {
		to: order.toEmail || '',
		subject: `Ordine materiali — ${order.site || 'Cantiere'}` + (order.job ? ` — Commessa: ${order.job}` : ''),
		body: buildEmailContent(order)
	};

	try {
		const res = await fetch('/send', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		});
		if (!res.ok) throw new Error(await res.text());
		alert('Email inviata tramite server.');
	} catch (err) {
		alert('Invio via server fallito: ' + err.message);
	}
});

// update preview live when quantities or checks change
materialsContainer.addEventListener('input', updatePreview);
materialsContainer.addEventListener('change', updatePreview);

if (catalogSearch) {
    catalogSearch.addEventListener('input', e => filterCatalog(e.target.value));
}

// inizializza stato invio
if (sendBtn) sendBtn.disabled = true;
renderCatalog();
updatePreview();
