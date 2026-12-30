/* Human/Motives controls: draws the knobs, colours the sliders and fills in the values.
   Put it after the controls and before the tool's own script. It keeps up when a script sets
   input.value (Random). The tool just listens to "input" on the range, as always.
   Own text in a value? Use <output data-own> and write it yourself. */
(() => {
  const native = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  const ARC = 'M12.7 35.3A16 16 0 1 1 35.3 35.3'; // 270 degrees, open at the bottom

  function setup(input) {
    if (input.hmReady) return;
    input.hmReady = true;
    const holder = input.parentElement, knob = holder.classList.contains('hm-knob');
    const number = (name, fallback) => input[name] === '' ? fallback : +input[name];
    const min = () => number('min', 0), max = () => number('max', 100);
    let arc, needle, output = holder.querySelector('output');

    if (knob) {
      input.insertAdjacentHTML('afterend', `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${ARC}"/><path class="value" d="${ARC}" pathLength="100"/><path class="needle" d="M24 19V8"/></svg>`);
      arc = holder.querySelector('.value'); needle = holder.querySelector('.needle');
      if (!output) holder.append(output = document.createElement('output'));
    }

    function draw() {
      const v = (native.get.call(input) - min()) / (max() - min() || 1);
      input.style.setProperty('--v', v);
      if (knob) {
        const from = 'center' in input.dataset ? Math.min(v, .5) : 0;
        const length = 'center' in input.dataset ? Math.abs(v - .5) : v;
        arc.style.strokeDasharray = `0 ${from * 100} ${length * 100} 200`;
        needle.setAttribute('transform', `rotate(${v * 270 - 135} 24 24)`);
      }
      if (output && !('own' in output.dataset)) output.textContent = native.get.call(input) + (input.dataset.unit || '');
    }
    Object.defineProperty(input, 'value', { configurable: true, get: () => native.get.call(input), set(v) { native.set.call(input, v); draw(); } });
    input.addEventListener('input', draw);
    draw();
    if (!knob) return;

    // Drag up/down or left/right: 150 px is the full range, Shift is five times finer
    let y, value; // y = height minus sideways position, so both directions count
    const send = (v, type = 'input') => { input.value = v; input.dispatchEvent(new Event(type, { bubbles: true })); };
    holder.addEventListener('pointerdown', e => { if (e.button) return; y = e.clientY - e.clientX; value = +input.value; holder.setPointerCapture(e.pointerId); input.focus({ preventScroll: true, focusVisible: false }); });
    holder.addEventListener('pointermove', e => {
      if (y === undefined) return;
      value = Math.max(min(), Math.min(max(), value + (y - e.clientY + e.clientX) / 150 * (max() - min()) / (e.shiftKey ? 5 : 1)));
      y = e.clientY - e.clientX; send(value);
    });
    const stop = () => { if (y !== undefined) { y = undefined; input.dispatchEvent(new Event('change', { bubbles: true })); } };
    holder.addEventListener('pointerup', stop); holder.addEventListener('pointercancel', stop);
    holder.addEventListener('dblclick', () => { send(input.defaultValue); input.dispatchEvent(new Event('change', { bubbles: true })); });
  }

  const find = () => document.querySelectorAll('.hm-slider input[type="range"], .hm-knob input[type="range"]').forEach(setup);
  find();
  window.hmControls = find; // call this after adding controls later
})();
