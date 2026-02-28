/* eslint-disable @typescript-eslint/no-unused-vars */
function FR_runFromPanel(prompt) {
  var text = 'FR CEP OK: ' + prompt;

  alert(text);
  if (typeof $ !== 'undefined' && $.writeln) {
    $.writeln(text);
  }

  return 'ok';
}
