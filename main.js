onload = () =>{
    document.body.classList.remove("container");
};
/* =========================================================
   ADD-ON: Pasto realista + mini-flores extra (bosque)
   PÉGALO AL FINAL DE main.js (sin borrar nada)
   ========================================================= */

(function forestAddOn(){
  function createGrassCarpet(){
    const carpet = document.querySelector('.grass-carpet');
    if(!carpet) return;

    const TOTAL = 420; // densidad de pasto
    const frag = document.createDocumentFragment();

    for(let i=0;i<TOTAL;i++){
      const blade = document.createElement('span');
      const hasLeaf = Math.random() < 0.18;
      blade.className = `grass-blade${hasLeaf ? ' has-leaf' : ''}`;

      const x     = Math.random() * 100;
      const h     = 9 + Math.random() * 16;       // 9–25vmin
      const w     = 0.28 + Math.random() * 0.85;  // 0.28–1.13vmin
      const tilt  = (Math.random() * 34) - 17;    // -17° a 17°
      const dur   = 2.4 + Math.random() * 3.0;    // 2.4–5.4s
      const delay = -(Math.random() * dur);
      const o     = 0.55 + Math.random() * 0.45;

      blade.style.setProperty('--x', `${x}%`);
      blade.style.setProperty('--h', `${h}vmin`);
      blade.style.setProperty('--w', `${w}vmin`);
      blade.style.setProperty('--tilt', `${tilt}deg`);
      blade.style.setProperty('--dur', `${dur}s`);
      blade.style.setProperty('--delay', `${delay}s`);
      blade.style.setProperty('--o', o.toFixed(2));

      frag.appendChild(blade);
    }

    carpet.innerHTML = '';
    carpet.appendChild(frag);
  }

  function makeFlowerHead(type = 2){
    // usa tus clases exactas
    const leafs = document.createElement('div');
    leafs.className = `flower__leafs flower__leafs--${type}`;

    for(let i=1;i<=4;i++){
      const petal = document.createElement('div');
      petal.className = `flower__leaf flower__leaf--${i}`;
      leafs.appendChild(petal);
    }

    const circle = document.createElement('div');
    circle.className = 'flower__white-circle';
    leafs.appendChild(circle);

    return leafs;
  }

  function createExtraGroundFlowers(){
    const ground = document.querySelector('.ground-decor');
    if(!ground) return;

    // IMPORTANT: no borra tus gh--1..6, solo agrega .ground-item
    // Limpia SOLO los items previos generados por JS para evitar duplicar
    ground.querySelectorAll('.ground-item').forEach(n => n.remove());

    const TOTAL = 18; // extra mini-flores
    const frag = document.createDocumentFragment();

    for(let i=0;i<TOTAL;i++){
      const item = document.createElement('div');
      item.className = 'ground-item';

      // Evitar que invadan mucho la izquierda (zona del texto)
      const leftMin = 14;
      const leftMax = 98;
      const x = leftMin + Math.random() * (leftMax - leftMin);

      const s = 0.34 + Math.random() * 0.22; // tamaño
      item.style.setProperty('--x', `${x}%`);
      item.style.setProperty('--s', s.toFixed(2));

      // tallo: 0 (sin tallo) / corto
      const r = Math.random();
      let stem = 0;
      if(r < 0.55) stem = 0;
      else if(r < 0.90) stem = 2.5 + Math.random()*3.5;
      else stem = 6 + Math.random()*4.5;

      item.style.setProperty('--stem', `${stem.toFixed(1)}vmin`);

      const stemDiv = document.createElement('div');
      stemDiv.className = 'mini-stem';
      item.appendChild(stemDiv);

      const type = Math.random() < 0.5 ? 2 : 3;
      item.appendChild(makeFlowerHead(type));

      item.style.animationDelay = `${(-Math.random()*4).toFixed(2)}s`;

      frag.appendChild(item);
    }

    ground.appendChild(frag);
  }

  function boot(){
    createGrassCarpet();
    createExtraGroundFlowers();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  }else{
    boot();
  }

  window.addEventListener('resize', () => {
    clearTimeout(window.__forestTO);
    window.__forestTO = setTimeout(boot, 140);
  }, { passive: true });
})();
class MeadowBuilder {
  constructor() {
    this.grassCarpet = document.querySelector(".grass-carpet");
    this.groundDecor = document.querySelector(".ground-decor");

    // Ajustes (puedes cambiar sin romper nada)
    this.GRASS_TOTAL = 140;     // 120–180 recomendado
    this.EXTRA_FLOWERS_TOTAL = 24; // 22–26 recomendado
  }

  init() {
    // Pasto (alfombra)
    if (this.grassCarpet) this.createGrassCarpet();

    // Mini-flores extra (para que no se vea vacío)
    if (this.groundDecor) this.createExtraGroundFlowers();
  }

  // =========================
  // PASTO "REALISTA" (carpet)
  // =========================
  createGrassCarpet() {
    // Limpia solo lo generado por JS (si recargas)
    this.grassCarpet.innerHTML = "";

    const total = this.GRASS_TOTAL;

    for (let i = 0; i < total; i++) {
      const blade = document.createElement("div");
      blade.className = "grass-blade";

      // Distribución a lo ancho (con jitter)
      const x = (i / total) * 100 + (Math.random() * 1.8 - 0.9);

      // Variaciones naturales
      const h = this.rand(8, 18);              // alto en vmin
      const w = this.rand(0.55, 1.05);         // ancho en vmin
      const o = this.rand(0.55, 0.98);         // opacidad
      const tilt = this.rand(-12, 12);         // inclinación base
      const dur = this.rand(2.6, 4.6);         // duración sway
      const delay = this.rand(0, 1.2);         // delay

      blade.style.setProperty("--x", `${x}%`);
      blade.style.setProperty("--h", `${h}vmin`);
      blade.style.setProperty("--w", `${w}vmin`);
      blade.style.setProperty("--o", o.toFixed(2));
      blade.style.setProperty("--tilt", `${tilt}deg`);
      blade.style.setProperty("--dur", `${dur.toFixed(2)}s`);
      blade.style.setProperty("--delay", `${delay.toFixed(2)}s`);

      // Algunas briznas con hojita lateral para romper repetición
      if (Math.random() < 0.28) blade.classList.add("has-leaf");

      this.grassCarpet.appendChild(blade);
    }
  }

  // ==========================================
  // MINI FLORES EXTRA (sin tallo / tallo corto)
  // ==========================================
  createExtraGroundFlowers() {
    const total = this.EXTRA_FLOWERS_TOTAL;

    // Evita duplicados si recargas
    const prev = this.groundDecor.querySelectorAll(".ground-extra");
    prev.forEach((n) => n.remove());

    for (let i = 0; i < total; i++) {
      const item = document.createElement("div");
      item.className = "ground-head ground-extra";

      // Evitar zona del texto (izquierda), y evitar el ramo (derecha muy pegada)
      // - Prioriza zona media/baja para que parezca “bosque”
      let x = this.rand(6, 96);

      // Empuja fuera del bloque del texto (aprox. 0–42%)
      if (x < 42 && Math.random() < 0.75) x = this.rand(46, 96);

      // Escalas pequeñas (no compiten con el ramo)
      const s = this.rand(0.38, 0.62);

      // Variación de altura leve (para no quedar “planchadas”)
      const yJitter = this.rand(-0.8, 0.8); // vmin

      // Variación de sentido
      const rot = this.rand(-13, 13);
      const flip = Math.random() < 0.28 ? -1 : 1;

      item.style.left = `${x}%`;
      item.style.bottom = `${(2.2 + yJitter).toFixed(2)}vmin`;
      item.style.transformOrigin = "bottom center";
      item.style.transform = `translateX(-50%) scale(${s.toFixed(
        2
      )}) rotate(${rot.toFixed(1)}deg) scaleX(${flip})`;

      // Decide si lleva tallito corto o sin tallo
      const stemType = Math.random();
      const stem =
        stemType < 0.55 ? 0 : stemType < 0.85 ? this.rand(2.8, 5.2) : this.rand(5.2, 7.5);

      // Tuft (pastito pegado a cada mini flor)
      const tuft = document.createElement("div");
      tuft.className = "tuft";
      item.appendChild(tuft);

      // Flor (cabeza mini, usando tus mismas piezas)
      const leafs = document.createElement("div");
      leafs.className = `flower__leafs ${Math.random() < 0.5 ? "flower__leafs--2" : "flower__leafs--3"}`;

      leafs.appendChild(this.makeDiv("flower__leaf flower__leaf--1"));
      leafs.appendChild(this.makeDiv("flower__leaf flower__leaf--2"));
      leafs.appendChild(this.makeDiv("flower__leaf flower__leaf--3"));
      leafs.appendChild(this.makeDiv("flower__leaf flower__leaf--4"));
      leafs.appendChild(this.makeDiv("flower__white-circle"));

      // Si tiene tallo corto, lo insertamos entre el tuft y la flor
      if (stem > 0) {
        const miniLine = document.createElement("div");
        miniLine.className = "mini-stem";
        miniLine.style.height = `${stem.toFixed(2)}vmin`;
        item.appendChild(miniLine);
        item.appendChild(leafs);
      } else {
        item.appendChild(leafs);
      }

      // Tonos alternados (como tu ramo)
      if (Math.random() < 0.5) {
        leafs.style.filter = "hue-rotate(20deg) saturate(0.55) brightness(1.25)"; // crema/pastel
      } else {
        leafs.style.filter = "hue-rotate(340deg) saturate(1) brightness(1.10)"; // rosa suave
      }

      this.groundDecor.appendChild(item);
    }
  }

  // Helpers
  makeDiv(className) {
    const d = document.createElement("div");
    d.className = className;
    return d;
  }

  rand(min, max) {
    return Math.random() * (max - min) + min;
  }
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  const meadow = new MeadowBuilder();
  meadow.init();
});
