(function () {
  'use strict';

  function CSInterface() {}

  CSInterface.prototype.evalScript = function (script, callback) {
    if (typeof __adobe_cep__ !== 'undefined' && __adobe_cep__.evalScript) {
      __adobe_cep__.evalScript(script, callback || function () {});
      return;
    }

    if (typeof callback === 'function') {
      callback('EvalScript error.');
    }
  };

  window.CSInterface = CSInterface;
})();
