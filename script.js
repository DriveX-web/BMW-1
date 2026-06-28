// DriveX — BMW Lineup
// Small, focused script: filter the 15 model cards by category pill,
// and keep the "X models shown" counter in sync.

document.addEventListener('DOMContentLoaded', function () {
  var pills = document.querySelectorAll('.pill');
  var cards = document.querySelectorAll('.card');
  var countLabel = document.getElementById('resultCount');
  var noResults = document.getElementById('noResults');

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      // swap the active pill
      pills.forEach(function (p) { p.classList.remove('is-active'); });
      pill.classList.add('is-active');

      var filter = pill.getAttribute('data-filter');
      var visibleCount = 0;

      cards.forEach(function (card) {
        var match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) visibleCount++;
      });

      countLabel.textContent = visibleCount;
      noResults.hidden = visibleCount !== 0;
    });
  });
});
