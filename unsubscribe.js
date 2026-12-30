// Copies the unsubscribe code from the link in the email into the form. This is the only script on
// the site; it runs on unsubscribe.html only and sends nothing anywhere by itself.
(function () {
  var t = new URLSearchParams(window.location.search).get('t');
  if (t) {
    document.getElementById('t').value = t;
  } else {
    document.getElementById('unsubscribe').hidden = true;
    document.getElementById('missing').hidden = false;
  }
})();
