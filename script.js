let hechas = 299;
let faltan = 231;
const meta = 358;
let pausado = false;

function setRol(rol) {
    const esAdmin = rol === 'admin';
    document.getElementById('role-admin').classList.toggle('active', esAdmin);
    document.getElementById('role-oper').classList.toggle('active', !esAdmin);
    document.getElementById('login-admin-fields').style.display = esAdmin ? 'block' : 'none';
    document.getElementById('login-oper-fields').style.display = esAdmin ? 'none' : 'block';
    document.getElementById('btn-login').textContent =
        esAdmin ? 'Ingresar como Administrador →' : 'Ingresar como Operario →';
}

const ejemplosLotes = [
    { ref: 'JNH 07226', op: 'OP-2026-301', cant: 400, oper: 'Pegar bolsillo' },
    { ref: 'JNH 3319',  op: 'OP-2026-302', cant: 280, oper: 'Cerrar tiro' },
    { ref: 'JNH 5540',  op: 'OP-2026-303', cant: 510, oper: 'Presillar' },
    { ref: 'JNH 8821',  op: 'OP-2026-304', cant: 330, oper: 'Pegar bolsillo' }
];
let idxLote = 0;
let totalLotes = 3;

function agregarLote() {
    const l = ejemplosLotes[idxLote % ejemplosLotes.length];
    idxLote++;
    totalLotes++;

    const item = document.createElement('div');
    item.className = 'lot-item selected';
    item.innerHTML =
        `<div class="lot-ref"><span>${l.ref}</span><span class="lot-op-tag">${l.oper}</span></div>` +
        `<div class="lot-meta">${l.op} · cortadas ${l.cant} · Traseros</div>`;
    document.getElementById('admin-lots').prepend(item);
    document.getElementById('admin-count').textContent = totalLotes;

    const sig = ejemplosLotes[idxLote % ejemplosLotes.length];
    document.getElementById('f-ref').textContent = sig.ref;
    document.getElementById('f-op').textContent = sig.op;
    document.getElementById('f-cant').textContent = sig.cant;
    document.getElementById('f-oper').textContent = sig.oper;

    const pill = document.getElementById('admin-sync');
    pill.textContent = 'Enviando 1...';
    pill.classList.add('sending');
    setTimeout(() => {
        pill.textContent = 'Todo enviado ✓';
        pill.classList.remove('sending');
        item.classList.remove('selected');
    }, 700);
}

function actualizarVista() {
    document.getElementById('kpi-hechas').textContent = hechas;
    document.getElementById('kpi-faltan').textContent = faltan;
    document.getElementById('kpi-meta').textContent = `${hechas} / ${meta}`;
    document.getElementById('kpi-efic').textContent = `${Math.round((hechas / meta) * 100)}%`;
}

function flashSync() {
    const pill = document.getElementById('demo-sync');
    pill.textContent = 'Enviando 1...';
    pill.classList.add('sending');
    setTimeout(() => {
        pill.textContent = 'Todo enviado ✓';
        pill.classList.remove('sending');
    }, 500);
}

function sumarUno() {
    if (pausado || faltan <= 0) return;
    hechas++;
    faltan--;
    actualizarVista();
    flashSync();
}

function restarUno() {
    if (pausado || hechas <= 0) return;
    hechas--;
    faltan++;
    actualizarVista();
    flashSync();
}

function togglePausa() {
    pausado = !pausado;
    const btnPlus = document.getElementById('btn-plus');
    const btnPause = document.getElementById('btn-pause');

    if (pausado) {
        btnPlus.classList.add('paused-state');
        btnPlus.textContent = '⏸ EN PAUSA';
        btnPause.classList.add('active');
        btnPause.textContent = '▶ Reanudar';
    } else {
        btnPlus.classList.remove('paused-state');
        btnPlus.textContent = '+1';
        btnPause.classList.remove('active');
        btnPause.textContent = '⏸ Pausar';
    }
}
