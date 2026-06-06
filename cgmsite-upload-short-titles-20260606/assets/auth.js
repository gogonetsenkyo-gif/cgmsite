
(() => {
  const PASSWORD_HASH = "73e1070d2600bc828caa61aee819a05e91c629d4ebcaa4397f1484108f58257b";
  const STORAGE_KEY = "cgm-story-auth";

  const css = document.createElement("style");
  css.textContent = `
    .auth-screen {
      align-items: center;
      background: #f2f4fb;
      color: #212121;
      display: flex;
      inset: 0;
      justify-content: center;
      padding: 24px;
      position: fixed;
      z-index: 9999;
    }
    .auth-panel {
      background: #ffffff;
      border: 1px solid #dcdddd;
      border-radius: 8px;
      box-shadow: 0 20px 60px rgba(33, 33, 33, 0.12);
      max-width: 440px;
      padding: 34px;
      width: 100%;
    }
    .auth-brand {
      color: #028aa8;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.06em;
      margin: 0 0 10px;
    }
    .auth-panel h1 {
      font-size: 30px;
      font-weight: 700;
      letter-spacing: 0.05em;
      line-height: 1.45;
      margin: 0 0 12px;
    }
    .auth-panel p {
      color: #4f5559;
      font-size: 15px;
      line-height: 1.8;
      margin: 0 0 22px;
    }
    .auth-field {
      display: grid;
      gap: 8px;
    }
    .auth-field label {
      font-size: 14px;
      font-weight: 700;
    }
    .auth-field input {
      border: 1px solid #dcdddd;
      border-radius: 8px;
      font: inherit;
      min-height: 48px;
      padding: 10px 12px;
      width: 100%;
    }
    .auth-button {
      background: #03aad4;
      border: 0;
      border-radius: 8px;
      color: #ffffff;
      cursor: pointer;
      font: inherit;
      font-size: 15px;
      font-weight: 700;
      margin-top: 18px;
      min-height: 48px;
      width: 100%;
    }
    .auth-error {
      color: #b42318;
      font-size: 14px;
      font-weight: 700;
      margin-top: 12px;
      min-height: 24px;
    }
  `;
  document.head.append(css);

  const toHex = (buffer) =>
    [...new Uint8Array(buffer)]
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

  async function sha256(value) {
    const encoded = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest("SHA-256", encoded);
    return toHex(digest);
  }

  function unlock() {
    document.querySelector(".auth-screen")?.remove();
    document.body.classList.remove("auth-mounted");
    document.documentElement.classList.remove("auth-pending");
  }

  function mount() {
    document.body.classList.add("auth-mounted");
    const screen = document.createElement("div");
    screen.className = "auth-screen";
    screen.innerHTML = `
      <form class="auth-panel" autocomplete="off">
        <p class="auth-brand">CGM みんなのストーリー</p>
        <h1>限定公開ページ</h1>
        <p>閲覧用パスワードを入力してください。</p>
        <div class="auth-field">
          <label for="story-password">パスワード</label>
          <input id="story-password" name="password" type="password" required autocomplete="current-password">
        </div>
        <button class="auth-button" type="submit">記事を見る</button>
        <div class="auth-error" aria-live="polite"></div>
      </form>
    `;
    document.body.append(screen);

    const form = screen.querySelector("form");
    const input = screen.querySelector("input");
    const error = screen.querySelector(".auth-error");
    input.focus();

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      error.textContent = "";
      try {
        const hash = await sha256(input.value);
        if (hash === PASSWORD_HASH) {
          sessionStorage.setItem(STORAGE_KEY, PASSWORD_HASH);
          unlock();
          return;
        }
        error.textContent = "パスワードが違います。";
        input.select();
      } catch {
        error.textContent = "このブラウザでは認証処理を実行できません。";
      }
    });
  }

  if (sessionStorage.getItem(STORAGE_KEY) === PASSWORD_HASH) {
    unlock();
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
