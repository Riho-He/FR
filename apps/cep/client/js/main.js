(function () {
  var csInterface = new CSInterface();
  var promptInput = document.getElementById('prompt');
  var runButton = document.getElementById('run');
  var output = document.getElementById('output');

  function render(text) {
    if (output) output.textContent = text;
  }

  runButton.addEventListener('click', function () {
    var prompt = (promptInput.value || '').trim();
    if (!prompt) {
      render('prompt is required');
      return;
    }

    render('calling host script...');
    var script = 'FR_runFromPanel(' + JSON.stringify(prompt) + ')';

    csInterface.evalScript(script, function (result) {
      if (!result || result === 'EvalScript error.') {
        render('host error: ' + (result || 'unknown'));
        return;
      }

      render('host result: ' + result);
    });
  });
})();
