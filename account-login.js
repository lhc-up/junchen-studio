const form = document.querySelector('#login-form');
const button = document.querySelector('#login');
const message = document.querySelector('#message');
const registerButton = document.querySelector('#register');

function setMessage(text) {
  if (message) message.textContent = text;
}

if (registerButton) {
  registerButton.addEventListener('click', async () => {
    try {
      const result = await window.desktop.openRegistration();
      if (typeof result === 'string' && result) setMessage(result);
    } catch (error) {
      setMessage(error && error.message ? error.message : String(error));
    }
  });
}

window.desktop
  .loginStatus()
  .then((status) => {
    if (status && status.notice) setMessage(status.notice);
  })
  .catch((error) => setMessage(error && error.message ? error.message : String(error)));

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    button.disabled = true;
    setMessage('正在校验本地账号…');
    const phone = form.phone.value.trim();
    const password = form.password.value;
    try {
      const result = await window.desktop.login(phone, password);
      form.password.value = '';
      setMessage((result && result.message) || '登录成功，正在打开工作台…');
    } catch (error) {
      form.password.value = '';
      setMessage(
        String((error && error.message) || error || '登录失败').replace(
          /^Error invoking remote method '[^']+': Error: /,
          '',
        ),
      );
      button.disabled = false;
    }
  });
}
