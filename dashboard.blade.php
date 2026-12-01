<!DOCTYPE html>
<html lang="zh-CN" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>{{ $title ?? 'Xboard' }}</title>
  <link rel="stylesheet" href="/theme/{{ $theme ?? 'ModernGlass' }}/assets/theme.css" />
  <script>
    window.settings = {
      title: @json($title ?? 'Xboard'),
      assets_path: '/theme/{{ $theme ?? "ModernGlass" }}/assets',
      theme: @json($theme_config ?? (object)[]),
      version: @json($version ?? 'v20261102-d826a3b'),
      logo: @json($logo ?? ''),
      description: @json($description ?? '')
    };
  </script>
</head>
<body>
  <div id="app" class="app-shell">
    <div id="top-banner" class="top-banner" style="display: none;"></div>

    <header class="topbar">
      <div class="topbar-inner">
        <a href="#/dashboard" class="brand-link" id="brand-link">
          <span id="brand-mark" class="brand-mark">h.</span>
          <span id="brand-name" class="brand-name">{{ $title ?? 'Xboard' }}</span>
        </a>
        <div class="topbar-right">
          <button type="button" id="btn-toggle-lang" class="ghost-pill">简 / 繁</button>
          <button type="button" id="btn-logout" class="ghost-pill" style="display:none;" data-i18n="logout">登出</button>
        </div>
      </div>
    </header>

    <!-- 登录视图 -->
    <section id="login-view" class="login-stage hidden">
      <div class="login-grid">
        <div class="login-hero">
          <p id="hero-subtitle" class="hero-kicker">YOUR WORLD, UNRESTRICTED.</p>
          <h1 id="hero-title" class="hero-display">Hello,<br>again.</h1>
          <p id="hero-tagline" class="hero-caption">连接，自有新意。</p>
        </div>

        <div class="login-panel">
          <p class="panel-step" data-i18n="step_user">01 / 用户</p>
          <h2 class="panel-heading" data-i18n="login_title">登入</h2>

          <form id="login-form" class="auth-form">
            <div class="field-group">
              <label for="login-email" class="field-label" data-i18n="email_label">邮箱</label>
              <input type="email" id="login-email" class="field-input" placeholder="name@example.com" required autocomplete="email" />
            </div>

            <div class="field-group">
              <label for="login-password" class="field-label" data-i18n="password_label">密码</label>
              <div class="password-wrap">
                <input type="password" id="login-password" class="field-input password-input" placeholder="请输入密码" required autocomplete="current-password" />
                <button type="button" id="toggle-password" class="eye-btn" aria-label="显示或隐藏密码" title="显示或隐藏密码">👁</button>
              </div>
            </div>

            <div id="auth-message" class="auth-message hidden"></div>

            <button type="submit" id="btn-submit-login" class="primary-btn">
              <span data-i18n="login_btn">登入</span>
              <span aria-hidden="true">→</span>
            </button>

            <button type="button" id="btn-magic-login" class="secondary-btn">
              <span aria-hidden="true">✉</span>
              <span data-i18n="magic_login_btn">用邮箱链接登录</span>
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- 登录后主控台视图 -->
    <section id="dashboard-view" class="dashboard-stage hidden">
      <nav class="sub-nav" id="main-nav">
        <a href="#/dashboard" class="sub-nav-item" data-route="dashboard" data-i18n="nav_dashboard">仪表板</a>
        <a href="#/subscribe" class="sub-nav-item" data-route="subscribe" data-i18n="nav_subscribe">订阅中心</a>
        <a href="#/nodes" class="sub-nav-item" data-route="nodes" data-i18n="nav_nodes">节点状态</a>
        <a href="#/orders" class="sub-nav-item" data-route="orders" data-i18n="nav_orders">我的订单</a>
        <a href="#/tickets" class="sub-nav-item" data-route="tickets" data-i18n="nav_tickets">工单支持</a>
      </nav>
      <main id="main-view" class="main-content"></main>
    </section>
  </div>

  <!-- 通用弹窗 -->
  <div id="modal-overlay" class="modal-overlay hidden">
    <div class="modal-card">
      <div class="modal-header">
        <h3 id="modal-title">提示</h3>
        <button type="button" id="modal-close" class="close-btn">&times;</button>
      </div>
      <div id="modal-body" class="modal-body"></div>
    </div>
  </div>

  <script src="/theme/{{ $theme ?? 'ModernGlass' }}/assets/theme.js"></script>
</body>
</html>
