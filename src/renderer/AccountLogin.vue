<template>
  <main class="login-shell">
    <aside class="login-brand">
      <div class="brand-head">
        <img class="brand-logo" src="/assets/icons/junchen-studio.png" alt="峻晨木业Studio" />
        <div>
          <div class="brand-title">峻晨木业</div>
          <div class="brand-sub">JUNCHEN STUDIO</div>
        </div>
      </div>
      <div class="brand-hero">
        <h2>精密工业铝型材<br />三维设计工作台</h2>
        <p>从型材框架搭建、板材与光轴装配，到一键加工图与采购清单。</p>
      </div>
      <ul class="brand-points">
        <li>实时三维推拉建模与精准吸附</li>
        <li>自动生成加工孔图、DXF 与下料单</li>
        <li>工程文件缩略图预览与多窗口协同</li>
      </ul>
      <div class="brand-foot">JUNCHEN STUDIO · 离线本地版</div>
    </aside>
    <section class="login-panel">
      <h1>本地账号登录</h1>
      <p class="lead">离线版账号仅保存在本机，不联网验证。</p>
      <form id="login-form" ref="formEl" @submit.prevent="handleSubmit">
        <label>手机号<input id="phone" name="phone" v-model="phone" inputmode="tel" autocomplete="username" placeholder="请输入 11 位手机号" pattern="1[3-9][0-9]{9}" required maxlength="11" /></label>
        <label>密码<input id="password" name="password" v-model="password" type="password" autocomplete="current-password" placeholder="请输入登录密码" required minlength="1" maxlength="256" /></label>
        <p id="message" role="status">{{ message }}</p>
        <button id="login" type="submit" :disabled="submitting">登录工作台</button>
      </form>
      <div class="register-box">
        <p class="help">本地模式无需联网注册：输入新的手机号和密码登录，即在本机创建账号。</p>
        <button id="register" type="button" @click="handleRegister">本地账号说明</button>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';

const phone = ref('');
const password = ref('');
const message = ref('请输入手机号和密码；首次登录会自动创建本地账号');
const submitting = ref(false);
const formEl = ref<HTMLFormElement | null>(null);

function setMessage(text: string) {
  message.value = text;
}

async function handleRegister() {
  try {
    const result = await window.desktop.openRegistration();
    if (typeof result === 'string' && result) setMessage(result);
  } catch (error: any) {
    setMessage(error && error.message ? error.message : String(error));
  }
}

async function handleSubmit() {
  if (formEl.value && !formEl.value.reportValidity()) return;
  submitting.value = true;
  setMessage('正在校验本地账号…');
  const phoneValue = phone.value.trim();
  const passwordValue = password.value;
  try {
    const result = await window.desktop.login(phoneValue, passwordValue);
    password.value = '';
    setMessage((result && result.message) || '登录成功，正在打开工作台…');
  } catch (error: any) {
    password.value = '';
    setMessage(
      String((error && error.message) || error || '登录失败').replace(
        /^Error invoking remote method '[^']+': Error: /,
        '',
      ),
    );
    submitting.value = false;
  }
}

onMounted(() => {
  window.desktop
    .loginStatus()
    .then((status) => {
      if (status && status.notice) setMessage(status.notice);
    })
    .catch((error: any) => setMessage(error && error.message ? error.message : String(error)));
});
</script>
