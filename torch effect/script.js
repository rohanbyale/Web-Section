const torchDiv = document.querySelector('.torch-target');

torchDiv.addEventListener('mousemove', e => {
  const rect = torchDiv.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  torchDiv.style.setProperty('--x', x + 'px');
  torchDiv.style.setProperty('--y', y + 'px');
});
