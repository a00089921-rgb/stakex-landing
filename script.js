document.getElementById('waitlistForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const emailInput = document.getElementById('emailInput');
  const message = document.getElementById('formMessage');
  const email = emailInput.value.trim();

  if (!email) return;

  message.textContent = `Thanks! ${email} has been added to the StakeX early access list.`;
  emailInput.value = '';
});
