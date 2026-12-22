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
      var msg = 'Olá! Vi o sofá ' + el.dataset.name + ' (código ' + code + ')' +
        (code === 'TF-01' ? ' na cor ' + color : '') +
        ' neste link: ' + page + '#' + code.toLowerCase() + ' e quero fazer o pedido.' + from;
      el.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);
    });
    $('[data-chat]').forEach(function (el) {
      el.href = 'https://wa.me/' + PHONE + '?text=' +
        encodeURIComponent('Olá! Vi a página de sofás (' + page + ') e quero saber mais.' + from);
    });
  }

  $('[data-color]').forEach(function (button) {
    button.addEventListener('click', function () {
      color = button.dataset.color;
      text('color-name', color);
      press($('[data-color]'), button);
      links();
    });
  });

  function chooseArea(button) {
    area = button.dataset.area;
    press($('[data-area]'), button);
    text('eta-top', 'Você é da região de ' + area + '? Estamos a cerca de');
    text('eta-big', button.dataset.min + ' min');
    text('eta-bottom', 'de você. Venha ver o sofá de perto.');
    text('pin-text', area + ': estamos a cerca de ' + button.dataset.min + ' min de você');
    links();
  }
  $('[data-area]').forEach(function (button) {
    button.addEventListener('click', function () { chooseArea(button); });
  });

  // Anúncios por região: /sofas-a-venda/?bairro=lapa já abre com o bairro escolhido.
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

  // Barra de compra no celular: só aparece depois do topo.
  var bar = document.querySelector('.bar');
  new IntersectionObserver(function (entries) {
    bar.classList.toggle('show', !entries[0].isIntersecting);
  }).observe(document.querySelector('.hero .actions'));
})();
