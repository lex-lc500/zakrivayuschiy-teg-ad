const memoryDialog = document.querySelector('#memory-dialog');
const openDialogButton = document.querySelector('#open-dialog');

openDialogButton.addEventListener('click', () => memoryDialog.showModal());

memoryDialog.addEventListener('click', (event) => {
  if (event.target === memoryDialog) {
    const rect = memoryDialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) memoryDialog.close();
  }
});
