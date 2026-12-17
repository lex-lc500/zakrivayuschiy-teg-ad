/* Сообщаем скринридерам о текущем состоянии сердца. */
document.querySelectorAll('.card__icon-button').forEach((button) => {
  button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', String(button.querySelector('.like-icon').classList.contains('is-liked')));
  });
});
document.querySelectorAll('.card__like-button').forEach((button, index) => {
  button.addEventListener('click', () => {
    const iconButton = document.querySelectorAll('.card__icon-button')[index];
    iconButton.setAttribute('aria-pressed', String(iconButton.querySelector('.like-icon').classList.contains('is-liked')));
  });
});
