// Pedido por WhatsApp (código, nome, cor, link e bairro), escolha de cor/bairro e conversão do Google Ads.
(function () {
  var PHONE = '5511969506157';
  // Mesmo rótulo da página de reforma; troque se criar uma conversão só para vendas.
  var CONVERSION = 'AW-18527208848/vvynCO3r-qMdEJCLu4JF';
  var color = 'Marrom';
  var area = '';
  var $ = function (s) { return document.querySelectorAll(s); };
  var text = function (id, value) { document.getElementById(id).textContent = value; };
  var press = function (list, chosen) {
    list.forEach(function (el) { el.setAttribute('aria-pressed', String(el === chosen)); });
  };

  function links() {
    var page = location.origin + location.pathname;
    var from = area ? ' Sou da região: ' + area + '.' : '';
    $('[data-code]').forEach(function (el) {
      var code = el.dataset.code;
      var msg = 'Olá! Vi ' + (el.dataset.what || 'o sofá') + ' ' + el.dataset.name + ' (código ' + code + ')' +
        (code === 'TF-01' ? ' na cor ' + color : '') +
        ' neste link: ' + page + '#' + code.toLowerCase() + ' e quero fazer o pedido com o desconto de 10% e o frete grátis (até 40 km) do site.' + from;
      el.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);
    });
    $('[data-chat]').forEach(function (el) {
      el.href = 'https://wa.me/' + PHONE + '?text=' +
        encodeURIComponent('Olá! Vi a página de sofás (' + page + ') e quero saber mais sobre o desconto de 10% e o frete grátis do site.' + from);
    });
  }

  $('[data-color]').forEach(function (button) {
    button.addEventListener('click', function () {
      color = button.dataset.color;
      text('color-name', color);
      text('bar-color', color);
      press($('[data-color]'), button);
      links();
    });
  });

  function chooseArea(button) {
    area = button.dataset.area;
    press($('[data-area]'), button);
    text('eta-top', 'Você é da região de ' + area + '? Estamos a cerca de');
    text('eta-big', button.dataset.min + ' min');
    text('eta-bottom', 'de você. No seu bairro o frete é grátis pelo site.');
    text('pin-text', area + ': a cerca de ' + button.dataset.min + ' min de você');
    links();
  }
  $('[data-area]').forEach(function (button) {
    button.addEventListener('click', function () { chooseArea(button); });
  });

  // Anúncios por região: /estofados/?bairro=lapa já abre com o bairro escolhido.
  var plain = function (s) {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  };
  var wanted = plain(new URLSearchParams(location.search).get('bairro') || '');
  $('[data-area]').forEach(function (button) {
    if (plain(button.dataset.area) === wanted) chooseArea(button);
  });
  links();

  $('[data-cta]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (typeof gtag === 'function') gtag('event', 'conversion', { send_to: CONVERSION, value: 1.0, currency: 'BRL' });
    });
  });

  // Fotos do produto: bolinhas levam à foto e acompanham o arraste.
  $('.product-photo').forEach(function (box) {
    var shots = box.querySelector('.shots');
    var dots = box.querySelectorAll('.dots button');
    if (!shots || !dots.length) return;
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { shots.scrollTo({ left: i * shots.clientWidth, behavior: 'smooth' }); });
    });
    shots.addEventListener('scroll', function () {
      var now = Math.round(shots.scrollLeft / shots.clientWidth);
      dots.forEach(function (dot, i) { dot.setAttribute('aria-current', String(i === now)); });
    }, { passive: true });
  });

  // Barra de compra no celular: aparece depois do topo e some quando o botão do TF-01 está na tela ou há outros produtos à vista.
  var bar = document.querySelector('.bar');
  var visible = new Set();
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { visible[e.isIntersecting ? 'add' : 'delete'](e.target); });
    bar.classList.toggle('show', visible.size === 0 && window.scrollY > 300);
  }, { rootMargin: '-104px 0px 0px 0px' });
  $('.hero .actions, #tf-01 .featured-body > .btn, .final .btn, .products, .bed').forEach(function (el) { observer.observe(el); });
  addEventListener('scroll', function () {
    bar.classList.toggle('show', visible.size === 0 && window.scrollY > 300);
  }, { passive: true });
})();
