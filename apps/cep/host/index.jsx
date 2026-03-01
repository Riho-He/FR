/* eslint-disable @typescript-eslint/no-unused-vars */
var FR_DEBUG = false;

function FR_runFromPanel(prompt) {
  var text = 'FR CEP OK: ' + prompt;

  if (FR_DEBUG) {
    alert(text);
  }
  if (typeof $ !== 'undefined' && $.writeln) {
    $.writeln(text);
  }

  return 'ok';
}
