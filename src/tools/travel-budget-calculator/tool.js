(function () {
  'use strict';

  function isValidAmount(value) {
    return typeof value === 'number' && isFinite(value) && value >= 0;
  }

  function calculateTravelBudget(days, flights, hotelPerNight, foodPerDay, activitiesPerDay) {
    if (typeof days !== 'number' || !isFinite(days) || days < 1 || days > 365 || Math.floor(days) !== days) { return null; }
    if (!isValidAmount(flights) || flights > 1000000) { return null; }
    if (!isValidAmount(hotelPerNight) || hotelPerNight > 100000) { return null; }
    if (!isValidAmount(foodPerDay) || foodPerDay > 100000) { return null; }
    if (!isValidAmount(activitiesPerDay) || activitiesPerDay > 100000) { return null; }
    var hotel = hotelPerNight * days;
    var food = foodPerDay * days;
    var activities = activitiesPerDay * days;
    var total = flights + hotel + food + activities;
    if (!isFinite(total)) { return null; }
    return {
      days: days,
      flights: flights,
      hotel: hotel,
      food: food,
      activities: activities,
      total: total,
      perDay: total / days
    };
  }

  function formatAmount(value) {
    if (Math.floor(value) === value) { return String(value); }
    return value.toFixed(2);
  }

  function travelBudgetVisual(data) {
    if (!data) { return null; }
    if (!isFinite(data.total) || data.total < 0) { return null; }
    var total = data.total;
    function percent(amount) {
      if (total === 0) { return 0; }
      return (amount / total) * 100;
    }
    return {
      total: data.total,
      perDay: data.perDay,
      text: 'Total: ' + data.perDay.toFixed(2) + ' per day, ' + formatAmount(data.total) + ' for the trip',
      segments: [
        { label: 'Flights', amount: data.flights, percent: percent(data.flights) },
        { label: 'Hotel', amount: data.hotel, percent: percent(data.hotel) },
        { label: 'Food', amount: data.food, percent: percent(data.food) },
        { label: 'Activities', amount: data.activities, percent: percent(data.activities) }
      ]
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateTravelBudget: calculateTravelBudget, travelBudgetVisual: travelBudgetVisual };
  }

  if (typeof document === 'undefined') { return; }

  function copyText(text, statusEl, doneMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        statusEl.textContent = doneMessage;
      }, function () {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      });
    } else {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        statusEl.textContent = doneMessage;
      } catch (e) {
        statusEl.textContent = 'Copy did not work. Select the result and copy it by hand.';
      }
      document.body.removeChild(area);
    }
  }

  function downloadFile(text, filename) {
    var blob = new Blob([text], { type: 'text/plain' });
    var blobUrl = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.setAttribute('href', blobUrl);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  function init() {
    var root = document.querySelector('[data-tool-shell="travel-budget-calculator"]');
    if (!root) { return; }
    var daysInput = root.querySelector('#travel-days');
    var flightsInput = root.querySelector('#travel-flights');
    var hotelInput = root.querySelector('#travel-hotel');
    var foodInput = root.querySelector('#travel-food');
    var activitiesInput = root.querySelector('#travel-activities');
    var result = root.querySelector('#travel-result');
    var error = root.querySelector('#travel-error');
    var status = root.querySelector('#travel-status');
    var visualEmpty = root.querySelector('#travel-visual-empty');
    var visualContent = root.querySelector('#travel-visual-content');
    var visualText = root.querySelector('#travel-visual-text');
    var flightsBar = root.querySelector('#travel-visual-flights');
    var hotelBar = root.querySelector('#travel-visual-hotel');
    var foodBar = root.querySelector('#travel-visual-food');
    var activitiesBar = root.querySelector('#travel-visual-activities');
    if (!daysInput || !flightsInput || !hotelInput || !foodInput || !activitiesInput || !result || !error || !status || !visualEmpty || !visualContent || !visualText || !flightsBar || !hotelBar || !foodBar || !activitiesBar) { return; }

    function renderVisual(data) {
      if (!data) {
        visualEmpty.hidden = false;
        visualContent.hidden = true;
        visualText.textContent = '';
        flightsBar.style.width = '0%';
        hotelBar.style.width = '0%';
        foodBar.style.width = '0%';
        activitiesBar.style.width = '0%';
        return;
      }
      visualEmpty.hidden = true;
      visualContent.hidden = false;
      visualText.textContent = data.text;
      flightsBar.style.width = data.segments[0].percent + '%';
      hotelBar.style.width = data.segments[1].percent + '%';
      foodBar.style.width = data.segments[2].percent + '%';
      activitiesBar.style.width = data.segments[3].percent + '%';
    }

    function calculate() {
      error.textContent = '';
      status.textContent = '';
      if (daysInput.value === '' || flightsInput.value === '' || hotelInput.value === '' || foodInput.value === '' || activitiesInput.value === '') {
        error.textContent = 'Enter a value in every field first.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      var data = calculateTravelBudget(Number(daysInput.value), Number(flightsInput.value), Number(hotelInput.value), Number(foodInput.value), Number(activitiesInput.value));
      if (!data) {
        error.textContent = 'Enter a trip of 1 to 365 days and amounts of 0 or more.';
        result.textContent = '';
        renderVisual(null);
        return;
      }
      result.textContent = 'Your trip costs ' + formatAmount(data.total) + ' in total, about ' + data.perDay.toFixed(2) + ' per day.';
      renderVisual(travelBudgetVisual(data));
    }
    root.querySelector('#travel-calculate').addEventListener('click', calculate);

    function clearAll() {
      daysInput.value = '';
      flightsInput.value = '';
      hotelInput.value = '';
      foodInput.value = '';
      activitiesInput.value = '';
      result.textContent = '';
      error.textContent = '';
      status.textContent = '';
      renderVisual(null);
      daysInput.focus();
    }
    root.querySelector('#travel-clear').addEventListener('click', clearAll);

    function onKey(event) {
      if (event.key === 'Enter') { event.preventDefault(); calculate(); }
      if (event.key === 'Escape') { clearAll(); }
    }
    daysInput.addEventListener('keydown', onKey);
    flightsInput.addEventListener('keydown', onKey);
    hotelInput.addEventListener('keydown', onKey);
    foodInput.addEventListener('keydown', onKey);
    activitiesInput.addEventListener('keydown', onKey);

    root.querySelector('#travel-example').addEventListener('click', function () {
      daysInput.value = '7';
      flightsInput.value = '400';
      hotelInput.value = '80';
      foodInput.value = '40';
      activitiesInput.value = '30';
      calculate();
    });
    root.querySelector('#travel-copy').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to copy yet.'; return; }
      copyText(result.textContent + ' ' + visualText.textContent, status, 'Result copied.');
    });
    root.querySelector('#travel-download').addEventListener('click', function () {
      if (result.textContent === '') { status.textContent = 'Nothing to download yet.'; return; }
      downloadFile(result.textContent + '\n' + visualText.textContent + '\n', 'travel-budget-calculator-result.txt');
      status.textContent = 'Result downloaded.';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
