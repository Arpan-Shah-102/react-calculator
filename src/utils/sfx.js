const calculate = new Audio('calc.mp3');
const click = new Audio('click.mp3');

export function playSound(sfx) {
  let audio;
  switch (sfx) {
    case 'calc':
      audio = calculate.cloneNode();
      break;
    case 'clk':
      audio = click.cloneNode();
      break;
    default:
      return;
  }
  audio.play();
  audio.addEventListener('ended', () => {
    audio.remove();
  });
}