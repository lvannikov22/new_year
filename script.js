let musicPlaying = false;
const bgMusic = document.getElementById('bgMusic');

function toggleMusic() {
  if (musicPlaying) {
    bgMusic.pause();
    document.getElementById('musicToggle').textContent = '🔊 Вкл. музыку';
    musicPlaying = false;
  } else {
    bgMusic.volume = 0.3;
    bgMusic.play().then(() => {
      document.getElementById('musicToggle').textContent = '🔇 Выкл. музыку';
      musicPlaying = true;
    }).catch(e => {
      alert('Нажмите ещё раз — браузер требует взаимодействия для звука.');
    });
  }
}

function typeText(element, text, speed = 80) {
  element.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(timer);
    }
  }, speed);
}

// Навигация
function showGeneralForm() {
  document.getElementById('mode-screen').style.display = 'none';
  document.getElementById('input-screen').style.display = 'block';
}

function showPersonalList() {
  document.getElementById('mode-screen').style.display = 'none';
  document.getElementById('personal-screen').style.display = 'block';
}

function backToMode() {
  document.getElementById('input-screen').style.display = 'none';
  document.getElementById('personal-screen').style.display = 'none';
  document.getElementById('mode-screen').style.display = 'block';
}

function restartAll() {
  document.getElementById('wishes-screen').style.display = 'none';
  document.getElementById('mode-screen').style.display = 'block';
}

// Общие пожелания
function showGeneralWishes() {
  const name = document.getElementById('firstName').value.trim();
  const patronymic = document.getElementById('patronymic').value.trim();

  if (!name || !patronymic) {
    alert('Пожалуйста, введите имя и отчество!');
    return;
  }

  const fullName = name + ' ' + patronymic;
  const wishes = `Пусть уходящий год останется в памяти ярким и незабываемым, а в Новом году тебя ждут ещё более прекрасные моменты, исполнение желаний и радость в каждом дне! 🎄✨`;

  showWishes(fullName, wishes);
}

// Персональные пожелания
function showPersonalWishes() {
  const selected = document.getElementById('personalSelect').value;

  if (!selected) {
    alert('Пожалуйста, выберите человека из списка!');
    return;
  }

  const personalData = {
    sergey: {
      name: "Сергей",
      text: "Дорогой дедушка! Пусть Новый год принесёт тебе крепкого здоровья, спокойствия, радости от общения с близкими и тёплых воспоминаний! 🎄"
    },
    galina: {
      name: "Галина",
      text: "Любимая бабушка! Желаю тебе душевного тепла, бодрости, уюта и чтобы каждый день дарил повод для улыбки! 💐"
    },
    tatiana: {
      name: "Татьяна",
      text: "Мама! Пусть Новый год наполнит твою жизнь лёгкостью, счастьем и моментами, за которые хочется благодарить судьбу. Спасибо за твою любовь — она наша главная опора! ❤️"
    },
    alexander: {
      name: "Александр",
      text: "Папа! Желаю вам сил, вдохновения, успехов в делах и чтобы каждый ваш день начинался с хорошего настроения. Спасибо за надёжность и поддержку! 🎁"
    },
    anastasia: {
      name: "Анастасия",
      text: "Сестра! Пусть Новый год подарит тебе яркие эмоции, исполнение самых смелых мечт, верных друзей и поводов гордиться собой. Люблю тебя и всегда рядом! ✨"
    }
  };

  const person = personalData[selected];
  if (person) {
    showWishes(person.name, person.text);
  }
}

// Показ результата
function showWishes(fullName, wishes) {
  document.getElementById('userName').textContent = fullName;
  const wishesEl = document.getElementById('wishesText');
  wishesEl.textContent = '';

  document.getElementById('mode-screen').style.display = 'none';
  document.getElementById('input-screen').style.display = 'none';
  document.getElementById('personal-screen').style.display = 'none';
  document.getElementById('wishes-screen').style.display = 'block';

  setTimeout(() => {
    typeText(wishesEl, wishes, 70);
  }, 300);

  const sig = document.getElementById('signature');
  sig.classList.add('blurred');
}

// // Раскрытие подписи
// function removeBlur() {
//   const sig = document.getElementById('signature');
//   sig.classList.remove('blurred');
// }