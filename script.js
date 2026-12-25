const intro = document.getElementById('intro');
const gift = document.getElementById('gift');
const openButton = document.getElementById('openButton');
const replayButton = document.getElementById('replayButton');
const song = document.getElementById('song');
const audioHint = document.getElementById('audioHint');

openButton.addEventListener('click', async () => {
  intro.classList.add('hidden');
  gift.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  try {
    await song.play();
    audioHint.textContent = 'Disfruta la canción ♡';
  } catch (error) {
    audioHint.textContent = 'Toca reproducir para escuchar la canción ♡';
  }
});

replayButton.addEventListener('click', async () => {
  song.currentTime = 0;
  try {
    await song.play();
    audioHint.textContent = 'Disfruta la canción ♡';
  } catch (error) {
    audioHint.textContent = 'Toca reproducir para escuchar la canción ♡';
  }
});
