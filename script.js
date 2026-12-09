var sim = document.getElementById('sim');
var nao = document.getElementById('nao');
var slot = document.getElementById('slot');

function fugir() {
  var w = nao.offsetWidth, h = nao.offsetHeight, m = 16;

  // reserva o espaço do botão para o "Sim" não se mexer
  if (!nao.classList.contains('solto')) {
    slot.style.width = w + 'px';
    slot.style.height = h + 'px';
  }
  nao.classList.add('solto');

  var maxX = window.innerWidth - w - m;
  var maxY = window.innerHeight - h - m;
  var x, y, tent = 0;
  do {
    x = m + Math.random() * Math.max(0, maxX - m);
    y = m + Math.random() * Math.max(0, maxY - m);
    var r = nao.getBoundingClientRect();
    tent++;
  } while (tent < 10 && Math.abs(x - r.left) < 80 && Math.abs(y - r.top) < 80);

  nao.style.left = x + 'px';
  nao.style.top = y + 'px';
}

['mouseenter', 'click', 'touchstart'].forEach(function (ev) {
  nao.addEventListener(ev, function (e) {
    e.preventDefault();
    fugir();
  }, { passive: false });
});

window.addEventListener('resize', function () {
  if (nao.classList.contains('solto')) fugir();
});

sim.addEventListener('click', function () {
  var w = window.open('https://open.spotify.com/playlist/37i9dQZF1EJvqpAQupkfpv?si=AhXqmcjhRZ-K0mzJFxs7kw&utm_source=copy-link&pi=NbaOcaRpT067x&sci=spotify%3Acard-config%3A1vratFKxJlFCZ01YlCRnl5', '_blank', 'noopener');
  if (!w) { window.location.href = 'https://open.spotify.com/playlist/37i9dQZF1EJvqpAQupkfpv?si=AhXqmcjhRZ-K0mzJFxs7kw&utm_source=copy-link&pi=NbaOcaRpT067x&sci=spotify%3Acard-config%3A1vratFKxJlFCZ01YlCRnl5'; }
});
