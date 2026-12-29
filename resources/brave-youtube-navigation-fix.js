(_ => {
  const origPerfNow = window.performance.now;
  let previous = 0;

  window.performance.now = function () {
    let current = origPerfNow.apply(this);
    if (current <= previous) {
      current = previous > 0 ? previous * (1 + Number.EPSILON) : Number.EPSILON;
    }

    return previous = current;
  }
})();
