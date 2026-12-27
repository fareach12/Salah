import { CT } from '../data/cities.js';
// One searchable list: type to filter, tap to choose.
export function cityPicker(input, list, pick) {
  let before = '';
  const show = (q) => {
    list.textContent = '';
    CT.filter((c) => c.n.toLowerCase().includes(q)).forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = c.n;
      b.onpointerdown = (e) => e.preventDefault(); // keep focus while tapping or scrolling
      b.onclick = () => {
        input.value = before = c.n;
        pick(c);
        input.blur();
      };
      list.appendChild(b);
    });
    list.hidden = !list.firstChild;
  };
  input.addEventListener('focus', () => {
    before = input.value;
    input.select();
    show('');
  });
  input.addEventListener('input', () => show(input.value.trim().toLowerCase()));
  input.addEventListener('blur', () => {
    list.hidden = true;
    input.value = before;
  });
}
