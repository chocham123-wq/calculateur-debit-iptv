// Calculateur de débit IPTV — licence MIT.
// Débit par flux (Mbit/s) × nombre d'écrans × 1,3 de marge pour les autres usages du foyer.

const MARGE = 1.3;

/**
 * Débit conseillé en Mbit/s.
 * @param {number} parFlux - débit d'un flux : 5 (HD), 8 (Full HD) ou 25 (4K)
 * @param {number} ecrans - nombre d'écrans qui regardent en même temps
 */
function debitConseille(parFlux, ecrans) {
  return Math.ceil(parFlux * ecrans * MARGE);
}

/** Verdict à partir du débit mesuré et du débit conseillé. */
function verdict(mesure, conseille) {
  if (!mesure) return null;
  if (mesure >= conseille) return { cls: 'v-ok', txt: 'Votre connexion suffit, avec de la marge.' };
  if (mesure >= conseille / MARGE) return { cls: 'v-warn', txt: "C'est juste : évitez les gros téléchargements pendant que vous regardez, et passez en Ethernet ou en Wi-Fi 5 GHz." };
  return { cls: 'v-bad', txt: "Débit insuffisant : baissez la qualité ou le nombre d'écrans, ou améliorez la connexion." };
}

if (typeof document !== 'undefined') {
  const $ = (id) => document.getElementById(id);
  const update = () => {
    const parFlux = Number($('q').value);
    const ecrans = Number($('s').value);
    const need = debitConseille(parFlux, ecrans);
    $('need').textContent = `${need} Mbit/s`;
    $('detail').textContent = `${ecrans} écran${ecrans > 1 ? 's' : ''} × ${parFlux} Mbit/s + 30 % de marge`;
    const v = verdict(Number($('d').value), need);
    $('verdict').innerHTML = v ? `<div class="verdict ${v.cls}">${v.txt}</div>` : '';
  };
  ['q', 's', 'd'].forEach((id) => $(id).addEventListener('input', update));
  update();
}

if (typeof module !== 'undefined') module.exports = { debitConseille, verdict, MARGE };
