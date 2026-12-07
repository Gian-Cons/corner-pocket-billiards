const form = document.querySelector('#reservation');
const { player, table, date, start, duration } = form.elements;
const feedback = document.querySelector('#feedback');
const openingHour = 12;
const closingHour = 22;

function timeLabel(hour) {
  return (hour % 12 || 12) + (hour < 12 ? ' AM' : ' PM');
}

for (let hour = openingHour; hour < closingHour; hour++) {
  start.add(new Option(timeLabel(hour), String(hour)));
}

function localDateString(day) {
  const month = String(day.getMonth() + 1).padStart(2, '0');
  return [day.getFullYear(), month, String(day.getDate()).padStart(2, '0')].join('-');
}

date.min = localDateString(new Date());

function showFeedback(type, title, detail) {
  const heading = document.createElement('strong');
  heading.textContent = title;
  feedback.className = type;
  feedback.replaceChildren(heading, document.createTextNode(detail));
}

form.addEventListener('input', () => {
  feedback.replaceChildren();
  feedback.className = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = player.value.trim();
  const now = new Date();
  const today = localDateString(now);
  date.min = today;
  const startHour = Number(start.value);
  const endHour = startHour + Number(duration.value) / 60;
  if (!name) {
    showFeedback('error', 'Enter your name.', 'Use at least one character other than a space.');
    player.focus();
    return;
  }
  if (date.value < today || (date.value === today && new Date(date.value + 'T' + start.value + ':00') <= now)) {
    showFeedback('error', 'Choose a future session.', 'Select a later start time or a different date.');
    return;
  }
  if (endHour > closingHour) {
    showFeedback('error', 'That session runs past closing.', 'Choose an earlier start time or a shorter session. The hall closes at 10 PM.');
    return;
  }
  const day = new Date(date.value + 'T12:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
  });
  showFeedback('success', 'Table request complete.', name + ' requested ' + table.value + ' for ' + day +
    ', from ' + timeLabel(startHour) + ' to ' + timeLabel(endHour) + '.');
});
