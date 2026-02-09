import '../styles/style.css';

//seleccionar todos los elementos del DOM
const score0El = document.getElementById('score--0');
const score1El = document.getElementById('score--1');
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');

const imgDice = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
// console.log(btnNew, btnRoll, btnHold);

//----VARIABLES GLOBALES----

let score, currentScore, activePlayer;

//----CONDICIONES INICIALES----

function initGame() {
  // imgDice.style.display = 'none';
  imgDice.classList.add('hidden');
  score = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  score0El.textContent = '0';
  score1El.textContent = '0';
  current0El.textContent = '0';
  current1El.textContent = '0';
  //cambiar el color del jugador activo
  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');
  btnRoll.disabled = false;
  btnHold.disabled = false;
  //quitar el css de victoria
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
}
initGame();

//----EVENTOS----

//evento tirar dado
btnRoll.addEventListener('click', function () {
  //generar numero aleatorio entre 1 y 6
  const dice = Math.trunc(Math.random() * 6) + 1;
  imgDice.src = `/images/dice-${dice}.png`;

  //mostrar dado
  imgDice.classList.remove('hidden');

  //si el dado es diferente de 1, sumar el numero al score actual
  if (dice !== 1) {
    currentScore += dice;
    // document.getElementById(`#current--${activePlayer}`).textContent =
    //   currentScore;
    if (activePlayer === 0) {
      current0El.textContent = currentScore;
    } else {
      current1El.textContent = currentScore;
    }
  } else {
    //cambiar de jugador
    switchPlayer();
  }
});

//evento nuevo juego
btnNew.addEventListener('click', function () {
  initGame();
});

//evento hold
btnHold.addEventListener('click', function () {
  // sumar el score actual al score total del jugador activo
  score[activePlayer] += currentScore;
  // opción corta:
  // document.querySelector(`#score--${activePlayer}`).textContent =
  //   score[activePlayer];
  // opción larga:
  if (activePlayer === 0) score0El.textContent = score[activePlayer];
  else score1El.textContent = score[activePlayer];

  // si no hay ganador, cambiar de jugador
  if (!checkWinner()) {
    switchPlayer();
  }
});
//con funciones flecha
// btnRoll.addEventListener('click', () => console.log('tirar dado'));
// btnNew.addEventListener('click', () => console.log('nuevo juego'));
// btnHold.addEventListener('click', () => console.log('hold'));

function switchPlayer() {
  currentScore = 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
  document.querySelector(`#current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  // if (activePlayer === 0) {
  //   current0El.textContent = 0;
  //   activePlayer = 1;
  //   player0El.classList.remove('player--active');
  //   player1El.classList.add('player--active');
  // } else {
  //   current1El.textContent = 0;
  //   activePlayer = 0;
  //   player0El.classList.add('player--active');
  //   player1El.classList.remove('player--active');
  // }
}

function checkWinner() {
  if (score[activePlayer] >= 10) {
    document
      .querySelector(`.player--${activePlayer}`)
      .classList.add('player--winner');

    document
      .querySelector(`.player--${activePlayer}`)
      .classList.remove('player--active');

    imgDice.classList.add('hidden');

    btnRoll.disabled = true;
    btnHold.disabled = true;

    return true;
  }
  return false;
}
