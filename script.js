(() => {
  const display = document.getElementById('display');
  let current = '0';
  let previous = null;
  let pendingOp = null;
  let justEvaluated = false;

  function render() {
    display.textContent = current;
  }

  function inputDigit(d) {
    if (justEvaluated) {
      current = d === '.' ? '0.' : d;
      justEvaluated = false;
    } else if (current === '0' && d !== '.') {
      current = d;
    } else if (d === '.' && current.includes('.')) {
      // ignore
    } else {
      current += d;
    }
    render();
  }

  function applyOp(op) {
    if (previous !== null && pendingOp && !justEvaluated) {
      evaluate();
    }
    previous = parseFloat(current);
    pendingOp = op;
    justEvaluated = true;
  }

  function evaluate() {
    if (previous === null || !pendingOp) return;
    const a = previous;
    const b = parseFloat(current);
    let r = 0;
    switch (pendingOp) {
      case '+': r = a + b; break;
      case '-': r = a - b; break;
      case '*': r = a * b; break;
      case '/': r = b === 0 ? NaN : a / b; break;
    }
    current = String(Number.isFinite(r) ? r : 'Error');
    previous = null;
    pendingOp = null;
    justEvaluated = true;
    render();
  }

  function clearAll() {
    current = '0';
    previous = null;
    pendingOp = null;
    justEvaluated = false;
    render();
  }

  function backspace() {
    if (justEvaluated) return;
    current = current.length > 1 ? current.slice(0, -1) : '0';
    render();
  }

  document.querySelectorAll('.keys button').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.digit !== undefined) inputDigit(btn.dataset.digit);
      else if (btn.dataset.op !== undefined) applyOp(btn.dataset.op);
      else if (btn.dataset.action === 'equals') evaluate();
      else if (btn.dataset.action === 'clear') clearAll();
      else if (btn.dataset.action === 'backspace') backspace();
    });
  });

  render();
})();
