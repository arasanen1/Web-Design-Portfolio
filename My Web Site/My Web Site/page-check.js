// Adds one line to the page so you can confirm the javascript folder is correct.
// You do not need to read or change this file.
window.addEventListener('load', function () {
  var note = document.createElement('p');
  note.className = 'check js-check';
  note.textContent = 'JavaScript is loaded.';
  var target = document.querySelector('.css-check');
  if (target && target.parentNode) {
    target.parentNode.insertBefore(note, target.nextSibling);
  }
});
