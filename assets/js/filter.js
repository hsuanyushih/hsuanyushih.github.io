// Category filter for the Work page.
// Without JavaScript every project stays visible and the buttons stay hidden.
(function () {
  var list = document.querySelector('.filters');
  var grid = document.getElementById('project-grid');
  var status = document.querySelector('.filter-status');
  if (!list || !grid) return;

  var buttons = list.querySelectorAll('.filter');
  var cards = grid.querySelectorAll('.card');
  list.hidden = false;

  function apply(category) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = category === 'All' || card.dataset.category === category;
      card.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.filter === category));
    });
    if (status) {
      status.textContent = category === 'All'
        ? ''
        : 'Showing ' + shown + ' ' + (shown === 1 ? 'project' : 'projects') + ' in ' + category + '.';
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () { apply(btn.dataset.filter); });
  });
})();
