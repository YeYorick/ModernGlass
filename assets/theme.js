(function () {
  const settings = window.settings || {};
  const themeCfg = settings.theme || {};

  const I18N = {
    zh_CN: {
      lang_btn: '繁體',
      menu_profile: '个人中心',
      menu_orders: '我的订单',
      menu_traffic: '流量明细',
      menu_fullscreen: '全屏',
      menu_exit_fullscreen: '退出全屏',
      menu_logout: '退出登录',
      step_user: '01 / 用户',
      login_title: '登入',
      email_label: '邮箱',
      email_placeholder: 'name@example.com',
      password_label: '密码',
      password_placeholder: '请输入密码',
      login_btn: '登入',
      magic_login_btn: '用邮箱链接登录',
      nav_dashboard: '仪表板',
      nav_subscribe: '订阅中心',
      nav_nodes: '节点状态',
      nav_invites: '我的邀请',
      nav_docs: '使用文档',
      nav_orders: '我的订单',
      nav_traffic: '流量明细',
      nav_tickets: '工单支持',
      nav_profile: '个人中心',
      current_plan: '当前订阅方案',
      no_plan: '暂无有效订阅',
      expire_at: '到期时间：',
      long_term: '长期有效',
      traffic_used: '已用流量 / 总流量',
      used_pct: '已使用',
      balance: '账户余额',
      email_prefix: '邮箱：',
      sub_link: '订阅链接',
      sub_desc: '复制下方订阅链接导入至客户端：',
      copy_link: '复制链接',
      reset_sub: '重置订阅',
      copied: '已复制',
      copied_desc: '订阅链接已复制到剪贴板。',
      reset_ok: '重置成功',
      reset_desc: '订阅链接已更新。',
      no_plans: '暂无可购买套餐。',
      buy_now: '立即购买',
      order_confirm: '确认订单',
      plan_label: '套餐',
      period_label: '周期',
      coupon_label: '优惠券（选填）',
      coupon_placeholder: '输入优惠码',
      verify_coupon: '核验优惠码',
      subtotal: '商品小计',
      discount: '优惠抵扣',
      payable: '应付金额',
      create_order: '提交订单',
      order_created: '订单已创建',
      order_no: '订单号：',
      pay_method: '支付方式',
      pay_now: '立即支付',
      pay_pending: '待支付',
      pay_paid: '已完成',
      pay_cancelled: '已取消',
      cancel_order: '取消订单',
      no_orders: '暂无订单记录。',
      my_orders: '我的订单',
      node_status: '节点状态',
      ticket_support: '工单支持',
      new_ticket: '新建工单',
      ticket_subject: '工单主题',
      ticket_subject_ph: '请简要描述问题',
      ticket_level: '紧急程度',
      level_low: '低',
      level_mid: '中',
      level_high: '高',
      ticket_msg: '问题描述',
      ticket_msg_ph: '请详细说明遇到的问题...',
      submit_ticket: '提交工单',
      no_tickets: '暂无工单记录，点击右上角「新建工单」发起咨询。',
      view_detail: '查看 / 回复',
      close_ticket: '关闭工单',
      reply_ph: '输入回复内容...',
      send_reply: '发送回复',
      status_open: '处理中',
      status_closed: '已关闭',
      traffic_detail_title: '流量明细',
      traffic_upload: '累计上传',
      traffic_download: '累计下载',
      traffic_total_used: '总计已用',
      traffic_remain: '剩余可用',
      traffic_log_title: '每日流量消耗记录',
      traffic_date: '日期',
      traffic_up_col: '上传流量',
      traffic_down_col: '下载流量',
      traffic_rate_col: '倍率',
      traffic_sum_col: '当日合计',
      no_traffic_logs: '暂无每日流量明细记录。',
      profile_title: '个人中心',
      account_info: '账号信息',
      account_created: '注册时间',
      commission_balance: '佣金余额',
      transfer_commission: '佣金划转至余额',
      transfer_amount_ph: '输入划转金额（元）',
      transfer_btn: '划转',
      notify_settings: '通知提醒设置',
      remind_expire: '到期邮件提醒',
      remind_traffic: '流量预警提醒',
      save_settings: '保存设置',
      change_password: '修改登录密码',
      old_password: '当前密码',
      new_password: '新密码',
      confirm_password: '确认新密码',
      update_password_btn: '更新密码',
      invite_title: '我的邀请',
      generate_invite_code: '生成邀请码',
      invite_link_label: '专属邀请链接',
      copy_invite_link: '复制邀请链接',
      invite_copied: '邀请链接已复制到剪贴板。',
      invited_users_count: '已邀请人数',
      commission_rate_label: '佣金比例',
      invite_codes_list: '我的邀请码列表',
      no_invite_codes: '暂无邀请码，点击右上角「生成邀请码」创建。',
      invite_code_created: '邀请码已生成。',
      docs_title: '使用文档',
      doc_category_label: '分类',
      doc_updated_at: '更新时间：',
      no_docs: '暂无使用文档。',
      select_doc_hint: '请从左侧选择一篇使用文档查看详情。',
      telegram_bind: 'Telegram 绑定',
      tg_bound: '已绑定',
      tg_unbound: '未绑定',
      bind_tg_btn: '获取绑定命令'
    },
    zh_TW: {
      lang_btn: '简体',
      menu_profile: '個人中心',
      menu_orders: '我的訂單',
      menu_traffic: '流量明細',
      menu_fullscreen: '全螢幕',
      menu_exit_fullscreen: '退出全螢幕',
      menu_logout: '退出登入',
      step_user: '01 / 用戶',
      login_title: '登入',
      email_label: '信箱',
      email_placeholder: 'name@example.com',
      password_label: '密碼',
      password_placeholder: '請輸入密碼',
      login_btn: '登入',
      magic_login_btn: '用信箱連結登入',
      nav_dashboard: '儀表板',
      nav_subscribe: '訂閱中心',
      nav_nodes: '節點狀態',
      nav_invites: '我的邀請',
      nav_docs: '使用文檔',
      nav_orders: '我的訂單',
      nav_traffic: '流量明細',
      nav_tickets: '工單支援',
      nav_profile: '個人中心',
      current_plan: '目前訂閱方案',
      no_plan: '尚無有效訂閱',
      expire_at: '到期時間：',
      long_term: '長期有效',
      traffic_used: '已用流量 / 總流量',
      used_pct: '已使用',
      balance: '帳戶餘額',
      email_prefix: '信箱：',
      sub_link: '訂閱連結',
      sub_desc: '複製下方訂閱連結匯入至客戶端：',
      copy_link: '複製連結',
      reset_sub: '重設訂閱',
      copied: '已複製',
      copied_desc: '訂閱連結已複製到剪貼簿。',
      reset_ok: '重設成功',
      reset_desc: '訂閱連結已更新。',
      no_plans: '目前無可購買方案。',
      buy_now: '立即購買',
      order_confirm: '確認訂單',
      plan_label: '方案',
      period_label: '週期',
      coupon_label: '優惠券（選填）',
      coupon_placeholder: '輸入優惠碼',
      verify_coupon: '核驗優惠碼',
      subtotal: '商品小計',
      discount: '優惠折抵',
      payable: '應付金額',
      create_order: '提交訂單',
      order_created: '訂單已建立',
      order_no: '訂單編號：',
      pay_method: '支付方式',
      pay_now: '立即支付',
      pay_pending: '待支付',
      pay_paid: '已完成',
      pay_cancelled: '已取消',
      cancel_order: '取消訂單',
      no_orders: '暫無訂單紀錄。',
      my_orders: '我的訂單',
      node_status: '節點狀態',
      ticket_support: '工單支援',
      new_ticket: '新建工單',
      ticket_subject: '工單主旨',
      ticket_subject_ph: '請簡要描述問題',
      ticket_level: '緊急程度',
      level_low: '低',
      level_mid: '中',
      level_high: '高',
      ticket_msg: '問題說明',
      ticket_msg_ph: '請詳細說明遇到的問題...',
      submit_ticket: '提交工單',
      no_tickets: '暫無工單紀錄，點擊右上角「新建工單」發起諮詢。',
      view_detail: '查看 / 回覆',
      close_ticket: '關閉工單',
      reply_ph: '輸入回覆內容...',
      send_reply: '發送回覆',
      status_open: '處理中',
      status_closed: '已關閉',
      traffic_detail_title: '流量明細',
      traffic_upload: '累計上傳',
      traffic_download: '累計下載',
      traffic_total_used: '總計已用',
      traffic_remain: '剩餘可用',
      traffic_log_title: '每日流量消耗紀錄',
      traffic_date: '日期',
      traffic_up_col: '上傳流量',
      traffic_down_col: '下載流量',
      traffic_rate_col: '倍率',
      traffic_sum_col: '當日合計',
      no_traffic_logs: '暫無每日流量明細紀錄。',
      profile_title: '個人中心',
      account_info: '帳號資訊',
      account_created: '註冊時間',
      commission_balance: '佣金餘額',
      transfer_commission: '佣金劃轉至餘額',
      transfer_amount_ph: '輸入劃轉金額（元）',
      transfer_btn: '劃轉',
      notify_settings: '通知提醒設定',
      remind_expire: '到期信箱提醒',
      remind_traffic: '流量預警提醒',
      save_settings: '儲存設定',
      change_password: '修改登入密碼',
      old_password: '目前密碼',
      new_password: '新密碼',
      confirm_password: '確認新密碼',
      update_password_btn: '更新密碼',
      invite_title: '我的邀請',
      generate_invite_code: '生成邀請碼',
      invite_link_label: '專屬邀請連結',
      copy_invite_link: '複製邀請連結',
      invite_copied: '邀請連結已複製到剪貼簿。',
      invited_users_count: '已邀請人數',
      commission_rate_label: '佣金比例',
      invite_codes_list: '我的邀請碼列表',
      no_invite_codes: '尚無邀請碼，點擊右上角「生成邀請碼」建立。',
      invite_code_created: '邀請碼已生成。',
      docs_title: '使用文檔',
      doc_category_label: '分類',
      doc_updated_at: '更新時間：',
      no_docs: '尚無使用文檔。',
      select_doc_hint: '請從左側選擇一篇使用文檔查看詳情。',
      telegram_bind: 'Telegram 綁定',
      tg_bound: '已綁定',
      tg_unbound: '未綁定',
      bind_tg_btn: '取得綁定指令'
    }
  };

  let currentLang = localStorage.getItem('xboard_lang') || 'zh_CN';
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.zh_CN[key] || key;

  function applyStaticI18n() {
    document.documentElement.lang = currentLang === 'zh_TW' ? 'zh-Hant' : 'zh-CN';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k === 'menu_fullscreen') {
        el.textContent = document.fullscreenElement ? t('menu_exit_fullscreen') : t('menu_fullscreen');
      } else {
        el.textContent = t(k);
      }
    });
    const emailInput = document.getElementById('login-email');
    const passInput = document.getElementById('login-password');
    if (emailInput) emailInput.placeholder = t('email_placeholder');
    if (passInput) passInput.placeholder = t('password_placeholder');
    const langBtn = document.getElementById('btn-toggle-lang');
    if (langBtn) {
      langBtn.textContent = t('lang_btn');
      langBtn.classList.toggle('active-lang', currentLang === 'zh_TW');
    }
  }

  // 套用主题外观配置
  if (themeCfg.primary_color) {
    document.documentElement.style.setProperty('--accent', themeCfg.primary_color);
  }
  if (settings.title) {
    document.title = settings.title;
    const brandNameEl = document.getElementById('brand-name');
    if (brandNameEl) brandNameEl.textContent = settings.title;
  }
  if (themeCfg.custom_logo_url || settings.logo) {
    const logoUrl = themeCfg.custom_logo_url || settings.logo;
    const markEl = document.getElementById('brand-mark');
    if (markEl) {
      markEl.innerHTML = `<img src="${logoUrl}" alt="logo" style="height:28px;width:auto;border-radius:6px;vertical-align:middle;">`;
    }
  }
  if (themeCfg.hero_subtitle) {
    const subEl = document.getElementById('hero-subtitle');
    if (subEl) subEl.textContent = themeCfg.hero_subtitle;
  }
  if (themeCfg.hero_title) {
    const titleEl = document.getElementById('hero-title');
    if (titleEl) titleEl.textContent = String(themeCfg.hero_title).split('\\n').join('\n');
  }
  if (themeCfg.hero_tagline) {
    const tagEl = document.getElementById('hero-tagline');
    if (tagEl) tagEl.textContent = themeCfg.hero_tagline;
  }
  if (themeCfg.announcement_banner) {
    const bannerEl = document.getElementById('top-banner');
    if (bannerEl) {
      bannerEl.textContent = themeCfg.announcement_banner;
      bannerEl.style.display = 'block';
    }
  }

  const loginView = document.getElementById('login-view');
  const dashboardView = document.getElementById('dashboard-view');
  const userMenuWrapper = document.getElementById('user-menu-wrapper');
  const userAvatarTrigger = document.getElementById('user-avatar-trigger');
  const userAvatarLetter = document.getElementById('user-avatar-letter');
  const userDropdown = document.getElementById('user-dropdown');
  const btnLogout = document.getElementById('btn-logout');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const authMsg = document.getElementById('auth-message');

  const getToken = () => localStorage.getItem('authorization') || localStorage.getItem('token') || '';
  const setToken = (tok) => {
    localStorage.setItem('authorization', tok);
    localStorage.setItem('token', tok);
  };
  const clearToken = () => {
    localStorage.removeItem('authorization');
    localStorage.removeItem('token');
    localStorage.removeItem('xboard_user_email');
  };

  function updateAvatarLetter(email) {
    const mail = email || localStorage.getItem('xboard_user_email') || '';
    if (mail) {
      localStorage.setItem('xboard_user_email', mail);
      userAvatarLetter.textContent = mail.trim().charAt(0).toUpperCase();
    }
  }

  // 头像下拉菜单交互
  userAvatarTrigger.onclick = (e) => {
    e.stopPropagation();
    const isHidden = userDropdown.classList.contains('hidden');
    userDropdown.classList.toggle('hidden', !isHidden);
    userAvatarTrigger.setAttribute('aria-expanded', String(isHidden));
  };

  document.addEventListener('click', (e) => {
    if (!userMenuWrapper.contains(e.target)) {
      userDropdown.classList.add('hidden');
      userAvatarTrigger.setAttribute('aria-expanded', 'false');
    }
  });

  userDropdown.querySelectorAll('a.dropdown-item').forEach((item) => {
    item.onclick = () => {
      userDropdown.classList.add('hidden');
      userAvatarTrigger.setAttribute('aria-expanded', 'false');
    };
  });

  // 全屏切换
  btnFullscreen.onclick = () => {
    userDropdown.classList.add('hidden');
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  document.addEventListener('fullscreenchange', () => {
    btnFullscreen.textContent = document.fullscreenElement ? t('menu_exit_fullscreen') : t('menu_fullscreen');
  });

  function showAuthMessage(msg, isInfo = false) {
    authMsg.textContent = msg;
    authMsg.classList.toggle('info', isInfo);
    authMsg.classList.remove('hidden');
  }

  function hideAuthMessage() {
    authMsg.classList.add('hidden');
    authMsg.textContent = '';
  }

  function showModal(title, html) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = html;
    document.getElementById('modal-overlay').classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
  }

  document.getElementById('modal-close').onclick = closeModal;

  const passInput = document.getElementById('login-password');
  document.getElementById('toggle-password').onclick = () => {
    passInput.type = passInput.type === 'password' ? 'text' : 'password';
  };

  async function apiRequest(endpoint, options = {}) {
    const token = getToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: token } : {}),
      ...(options.headers || {})
    };
    try {
      const res = await fetch(endpoint, { ...options, headers });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401 || res.status === 403) {
        return { error: 'unauthorized', message: data.message || '未登录或凭证已过期' };
      }
      if (!res.ok) {
        return { error: 'http_error', message: data.message || `请求失败 (${res.status})` };
      }
      return data;
    } catch (err) {
      return { error: 'network_error', message: err.message || '网络请求失败' };
    }
  }

  function showLoginStage() {
    loginView.classList.remove('hidden');
    dashboardView.classList.add('hidden');
    userMenuWrapper.style.display = 'none';
    userDropdown.classList.add('hidden');
  }

  function showDashboardStage() {
    loginView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    userMenuWrapper.style.display = 'inline-flex';
    updateAvatarLetter();
    handleRoute();
  }

  document.getElementById('btn-toggle-lang').onclick = () => {
    currentLang = currentLang === 'zh_CN' ? 'zh_TW' : 'zh_CN';
    localStorage.setItem('xboard_lang', currentLang);
    applyStaticI18n();
    if (!dashboardView.classList.contains('hidden')) {
      handleRoute();
    }
  };

  document.getElementById('login-form').onsubmit = async (e) => {
    e.preventDefault();
    hideAuthMessage();
    const email = document.getElementById('login-email').value.trim();
    const password = passInput.value;
    const submitBtn = document.getElementById('btn-submit-login');

    submitBtn.disabled = true;
    const res = await apiRequest('/api/v1/passport/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    submitBtn.disabled = false;

    const authToken = res && res.data && (res.data.auth_data || res.data.token);
    if (authToken) {
      setToken(authToken);
      updateAvatarLetter(email);
      showDashboardStage();
    } else {
      showAuthMessage((res && res.message) || '登录失败');
    }
  };

  document.getElementById('btn-magic-login').onclick = async () => {
    hideAuthMessage();
    const email = document.getElementById('login-email').value.trim();
    if (!email) {
      showAuthMessage('请先输入邮箱地址');
      document.getElementById('login-email').focus();
      return;
    }
    const magicBtn = document.getElementById('btn-magic-login');
    magicBtn.disabled = true;
    let res = await apiRequest('/api/v1/passport/auth/sendLoginLink', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
    if (res.error === 'http_error') {
      res = await apiRequest('/api/v1/passport/comm/sendEmailVerify', {
        method: 'POST',
        body: JSON.stringify({ email, isForget: 0 })
      });
    }
    magicBtn.disabled = false;
    if (!res.error) {
      showAuthMessage('登录链接已发送，请查收邮箱。', true);
    } else {
      showAuthMessage(res.message || '无法发送登录链接');
    }
  };

  btnLogout.onclick = () => {
    clearToken();
    hideAuthMessage();
    showLoginStage();
  };

  function formatBytes(bytes) {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  function formatDate(ts) {
    if (!ts) return t('long_term');
    return new Date(ts * 1000).toLocaleDateString(currentLang === 'zh_TW' ? 'zh-TW' : 'zh-CN');
  }

  function formatMoney(cents) {
    const val = Number(cents || 0) / 100;
    return '¥ ' + val.toFixed(2);
  }

  const mainView = document.getElementById('main-view');

  async function renderDashboard() {
    mainView.innerHTML = `<div class="card">...</div>`;
    const [subRes, infoRes] = await Promise.all([
      apiRequest('/api/v1/user/getSubscribe'),
      apiRequest('/api/v1/user/info')
    ]);

    if (subRes.error === 'unauthorized') {
      clearToken();
      showLoginStage();
      return;
    }

    if (infoRes && infoRes.data && infoRes.data.email) {
      updateAvatarLetter(infoRes.data.email);
    }

    const sub = (subRes && subRes.data) || {};
    const used = (sub.u || 0) + (sub.d || 0);
    const total = sub.transfer_enable || 1;
    const percent = Math.min(100, Math.round((used / total) * 100));

    mainView.innerHTML = `
      <div class="grid-3">
        <div class="card">
          <div class="stat-label">${t('current_plan')}</div>
          <div class="stat-value">${sub.plan ? sub.plan.name : t('no_plan')}</div>
          <div class="stat-sub">${t('expire_at')}${formatDate(sub.expired_at)}</div>
        </div>
        <div class="card">
          <div class="stat-label">${t('traffic_used')}</div>
          <div class="stat-value">${formatBytes(used)} <span style="font-size:15px;color:var(--text-secondary)">/ ${formatBytes(total)}</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${percent}%"></div></div>
          <div class="stat-sub">${t('used_pct')} ${percent}%</div>
        </div>
        <div class="card">
          <div class="stat-label">${t('balance')}</div>
          <div class="stat-value">${formatMoney(infoRes && infoRes.data ? infoRes.data.balance : 0)}</div>
          <div class="stat-sub">${t('email_prefix')}${infoRes && infoRes.data ? infoRes.data.email : ''}</div>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom:6px;">${t('sub_link')}</h3>
        <p style="font-size:13px;color:var(--text-secondary);">${t('sub_desc')}</p>
        <div class="sub-box">
          <input type="text" id="sub-url-input" class="sub-input" readonly value="${sub.subscribe_url || ''}" />
          <button type="button" class="action-btn" id="copy-sub-btn">${t('copy_link')}</button>
          <button type="button" class="action-btn outline" id="reset-sub-btn">${t('reset_sub')}</button>
        </div>
      </div>
    `;

    document.getElementById('copy-sub-btn').onclick = () => {
      const input = document.getElementById('sub-url-input');
      input.select();
      navigator.clipboard.writeText(input.value);
      showModal(t('copied'), `<p>${t('copied_desc')}</p>`);
    };

    document.getElementById('reset-sub-btn').onclick = async () => {
      const res = await apiRequest('/api/v1/user/resetSecurity');
      if (res && res.data) {
        showModal(t('reset_ok'), `<p>${t('reset_desc')}</p>`);
        renderDashboard();
      } else {
        showModal('提示', `<p>${res.message || '操作失败'}</p>`);
      }
    };
  }

  function extractPlanPeriods(plan) {
    const map = [
      { key: 'month_price', period: 'month_price', label: '月付' },
      { key: 'quarter_price', period: 'quarter_price', label: '季付' },
      { key: 'half_year_price', period: 'half_year_price', label: '半年付' },
      { key: 'year_price', period: 'year_price', label: '年付' },
      { key: 'two_year_price', period: 'two_year_price', label: currentLang === 'zh_TW' ? '兩年付' : '两年付' },
      { key: 'three_year_price', period: 'three_year_price', label: '三年付' },
      { key: 'onetime_price', period: 'onetime_price', label: '一次性' },
      { key: 'reset_price', period: 'reset_price', label: '流量重置' }
    ];

    const list = [];
    for (const item of map) {
      if (plan[item.key] !== null && plan[item.key] !== undefined && Number(plan[item.key]) > 0) {
        list.push({
          period: item.period,
          label: item.label,
          price: Number(plan[item.key])
        });
      }
    }

    if (list.length === 0 && Array.isArray(plan.prices)) {
      const labelMap = {
        month_price: '月付',
        quarter_price: '季付',
        half_year_price: '半年付',
        year_price: '年付',
        two_year_price: '两年付',
        three_year_price: '三年付',
        onetime_price: '一次性',
        reset_price: '流量重置'
      };
      for (const p of plan.prices) {
        if (p && p.period && Number(p.price) > 0) {
          list.push({
            period: p.period,
            label: labelMap[p.period] || p.period,
            price: Number(p.price)
          });
        }
      }
    }

    if (list.length === 0) {
      list.push({
        period: 'month_price',
        label: '月付',
        price: Number(plan.month_price || 0)
      });
    }
    return list;
  }

  async function openPurchaseModal(plan, initialPeriodObj) {
    const periods = extractPlanPeriods(plan);
    let selected = initialPeriodObj || periods[0];
    let discountCents = 0;
    let couponCode = '';

    const renderCheckoutHtml = () => {
      const finalCents = Math.max(0, selected.price - discountCents);
      return `
        <div class="modal-form">
          <div class="summary-box">
            <div class="summary-row"><span>${t('plan_label')}</span><strong>${plan.name}</strong></div>
            <div class="summary-row"><span>${t('period_label')}</span><strong>${selected.label}</strong></div>
            <div class="summary-row"><span>${t('subtotal')}</span><span>${formatMoney(selected.price)}</span></div>
            <div class="summary-row"><span>${t('discount')}</span><span>- ${formatMoney(discountCents)}</span></div>
            <div class="summary-row summary-total"><span>${t('payable')}</span><span>${formatMoney(finalCents)}</span></div>
          </div>

          <div class="field-group">
            <label class="field-label">${t('coupon_label')}</label>
            <div style="display:flex;gap:8px;">
              <input type="text" id="coupon-input" class="field-input" value="${couponCode}" placeholder="${t('coupon_placeholder')}" />
              <button type="button" class="action-btn outline" id="btn-check-coupon">${t('verify_coupon')}</button>
            </div>
            <div id="coupon-feedback" style="font-size:12px;color:var(--text-secondary);"></div>
          </div>

          <div id="order-error" class="auth-message hidden"></div>

          <button type="button" class="primary-btn" id="btn-confirm-order">${t('create_order')}</button>
        </div>
      `;
    };

    showModal(t('order_confirm'), renderCheckoutHtml());

    const bindCheckoutEvents = () => {
      document.getElementById('btn-check-coupon').onclick = async () => {
        const code = document.getElementById('coupon-input').value.trim();
        const fb = document.getElementById('coupon-feedback');
        if (!code) {
          discountCents = 0;
          couponCode = '';
          fb.textContent = '';
          return;
        }
        const res = await apiRequest('/api/v1/user/coupon/check', {
          method: 'POST',
          body: JSON.stringify({ code, plan_id: plan.id })
        });
        if (res && res.data) {
          couponCode = code;
          const d = res.data;
          if (d.type === 1) {
            discountCents = Number(d.value || 0);
          } else if (d.type === 2) {
            discountCents = Math.round(selected.price * (Number(d.value || 0) / 100));
          } else {
            discountCents = Number(d.discount_amount || d.value || 0);
          }
          fb.style.color = '#6ee7b7';
          fb.textContent = `已应用优惠券 (-${formatMoney(discountCents)})`;
          document.getElementById('modal-body').innerHTML = renderCheckoutHtml();
          bindCheckoutEvents();
        } else {
          discountCents = 0;
          fb.style.color = '#fca5a5';
          fb.textContent = (res && res.message) || '优惠券无效';
        }
      };

      document.getElementById('btn-confirm-order').onclick = async () => {
        const errEl = document.getElementById('order-error');
        const btn = document.getElementById('btn-confirm-order');
        errEl.classList.add('hidden');
        btn.disabled = true;

        const payload = {
          plan_id: plan.id,
          period: selected.period
        };
        const currentCoupon = (document.getElementById('coupon-input').value || '').trim();
        if (currentCoupon) {
          payload.coupon_code = currentCoupon;
        }

        const res = await apiRequest('/api/v1/user/order/save', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        btn.disabled = false;

        const tradeNo = res && (res.data || res.trade_no);
        if (res && !res.error && tradeNo) {
          await openPaymentModal(String(tradeNo));
        } else {
          errEl.textContent = (res && res.message) || '创建订单失败';
          errEl.classList.remove('hidden');
        }
      };
    };

    bindCheckoutEvents();
  }

  async function openPaymentModal(tradeNo) {
    const payRes = await apiRequest('/api/v1/user/order/getPaymentMethod');
    const methods = (payRes && payRes.data) || [];

    showModal(t('order_created'), `
      <div class="modal-form">
        <p style="font-size:13px;color:var(--text-secondary);">${t('order_no')}<strong>${tradeNo}</strong></p>
        <div class="field-group">
          <label class="field-label">${t('pay_method')}</label>
          <select id="payment-method-select" class="field-input">
            ${methods.length > 0
              ? methods.map(m => `<option value="${m.id}">${m.name} ${m.handling_fee ? `(+${m.handling_fee}%)` : ''}</option>`).join('')
              : `<option value="0">余额支付 / 默认结算</option>`}
          </select>
        </div>
        <div id="pay-error" class="auth-message hidden"></div>
        <div style="display:flex;gap:10px;">
          <button type="button" class="primary-btn" id="btn-pay-submit">${t('pay_now')}</button>
          <button type="button" class="secondary-btn" id="btn-view-orders">${t('nav_orders')}</button>
        </div>
      </div>
    `);

    document.getElementById('btn-view-orders').onclick = () => {
      closeModal();
      window.location.hash = '#/orders';
    };

    document.getElementById('btn-pay-submit').onclick = async () => {
      const methodId = document.getElementById('payment-method-select').value;
      const errEl = document.getElementById('pay-error');
      const btn = document.getElementById('btn-pay-submit');
      btn.disabled = true;

      const res = await apiRequest('/api/v1/user/order/checkout', {
        method: 'POST',
        body: JSON.stringify({ trade_no: tradeNo, method: Number(methodId) })
      });
      btn.disabled = false;

      if (res && !res.error) {
        if (res.type === 1 && res.data) {
          window.open(res.data, '_blank');
        }
        closeModal();
        window.location.hash = '#/orders';
      } else {
        errEl.textContent = (res && res.message) || '支付请求失败';
        errEl.classList.remove('hidden');
      }
    };
  }

  async function renderSubscribe() {
    mainView.innerHTML = `<div class="card">...</div>`;
    const res = await apiRequest('/api/v1/user/plan/fetch');
    const plans = (res && res.data) || [];

    if (plans.length === 0) {
      mainView.innerHTML = `<div class="card">${t('no_plans')}</div>`;
      return;
    }

    mainView.innerHTML = `<div class="grid-3" id="plans-grid"></div>`;
    const grid = document.getElementById('plans-grid');

    plans.forEach((p, idx) => {
      const periods = extractPlanPeriods(p);
      let activePeriod = periods[0];

      const card = document.createElement('div');
      card.className = 'card plan-card';
      card.innerHTML = `
        <div>
          <span class="tag">${p.transfer_enable} GB</span>
          <h3 style="margin:10px 0 4px;">${p.name}</h3>
          <div class="stat-value" id="plan-price-${idx}">${formatMoney(activePeriod.price)}</div>
          <div class="period-pills" id="plan-periods-${idx}">
            ${periods.map((pr, pIdx) => `
              <button type="button" class="period-pill ${pIdx === 0 ? 'active' : ''}" data-pidx="${pIdx}">${pr.label}</button>
            `).join('')}
          </div>
          <p style="font-size:13px;color:var(--text-secondary);white-space:pre-line;">${p.content || ''}</p>
        </div>
        <button type="button" class="primary-btn" id="buy-plan-${idx}">${t('buy_now')}</button>
      `;
      grid.appendChild(card);

      card.querySelectorAll('.period-pill').forEach((pill) => {
        pill.onclick = () => {
          card.querySelectorAll('.period-pill').forEach(el => el.classList.remove('active'));
          pill.classList.add('active');
          activePeriod = periods[Number(pill.dataset.pidx)];
          document.getElementById(`plan-price-${idx}`).textContent = formatMoney(activePeriod.price);
        };
      });

      document.getElementById(`buy-plan-${idx}`).onclick = () => {
        openPurchaseModal(p, activePeriod);
      };
    });
  }

  async function renderNodes() {
    mainView.innerHTML = `<div class="card">...</div>`;
    const res = await apiRequest('/api/v1/user/server/fetch');
    const servers = (res && res.data) || [];
    mainView.innerHTML = `
      <div class="card">
        <h3 style="margin-bottom:14px;">${t('node_status')} (${servers.length})</h3>
        <div class="list-stack">
          ${servers.map(s => `
            <div class="list-item">
              <div><span class="status-dot" style="background:${s.is_online ? 'var(--success)' : 'var(--danger)'}"></span><strong>${s.name}</strong></div>
              <div><span class="tag">${(s.type || '').toUpperCase()}</span> <span class="tag muted">${s.rate || '1.0'}x</span></div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function orderStatusBadge(status) {
    if (status === 0) return `<span class="tag warn">${t('pay_pending')}</span>`;
    if (status === 2) return `<span class="tag muted">${t('pay_cancelled')}</span>`;
    return `<span class="tag success">${t('pay_paid')}</span>`;
  }

  async function renderOrders() {
    mainView.innerHTML = `<div class="card">...</div>`;
    const res = await apiRequest('/api/v1/user/order/fetch');
    const orders = (res && res.data) || [];

    mainView.innerHTML = `
      <div class="card">
        <h3 style="margin-bottom:14px;">${t('my_orders')}</h3>
        ${orders.length === 0 ? `<p style="color:var(--text-secondary);">${t('no_orders')}</p>` : `
          <div class="list-stack">
            ${orders.map(o => `
              <div class="list-item">
                <div>
                  <div><strong>${o.plan ? o.plan.name : ''}</strong> · <span style="font-family:monospace;font-size:12px;color:var(--text-secondary);">${o.trade_no}</span></div>
                  <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;">${formatMoney(o.total_amount)} · ${o.created_at ? formatDate(o.created_at) : ''}</div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  ${orderStatusBadge(o.status)}
                  ${o.status === 0 ? `
                    <button type="button" class="action-btn" onclick="window.__payOrder('${o.trade_no}')">${t('pay_now')}</button>
                    <button type="button" class="action-btn outline" onclick="window.__cancelOrder('${o.trade_no}')">${t('cancel_order')}</button>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  window.__payOrder = (tradeNo) => openPaymentModal(tradeNo);
  window.__cancelOrder = async (tradeNo) => {
    const res = await apiRequest('/api/v1/user/order/cancel', {
      method: 'POST',
      body: JSON.stringify({ trade_no: tradeNo })
    });
    if (res && !res.error) {
      renderOrders();
    } else {
      showModal('提示', `<p>${res.message || '取消失败'}</p>`);
    }
  };

  // 新增：流量明细页面
  async function renderTraffic() {
    mainView.innerHTML = `<div class="card">...</div>`;
    const [subRes, logRes] = await Promise.all([
      apiRequest('/api/v1/user/getSubscribe'),
      apiRequest('/api/v1/user/stat/getTrafficLog')
    ]);

    const sub = (subRes && subRes.data) || {};
    const up = Number(sub.u || 0);
    const down = Number(sub.d || 0);
    const totalUsed = up + down;
    const totalQuota = Number(sub.transfer_enable || 0);
    const remain = Math.max(0, totalQuota - totalUsed);
    const logs = Array.isArray(logRes && logRes.data) ? logRes.data : [];

    mainView.innerHTML = `
      <div class="grid-3">
        <div class="card">
          <div class="stat-label">${t('traffic_upload')} / ${t('traffic_download')}</div>
          <div class="stat-value" style="font-size:22px;">↑ ${formatBytes(up)} · ↓ ${formatBytes(down)}</div>
          <div class="stat-sub">${t('traffic_total_used')}：${formatBytes(totalUsed)}</div>
        </div>
        <div class="card">
          <div class="stat-label">${t('traffic_remain')}</div>
          <div class="stat-value">${formatBytes(remain)}</div>
          <div class="stat-sub">${t('traffic_used')}：${formatBytes(totalUsed)} / ${formatBytes(totalQuota)}</div>
        </div>
        <div class="card">
          <div class="stat-label">${t('current_plan')}</div>
          <div class="stat-value" style="font-size:22px;">${sub.plan ? sub.plan.name : t('no_plan')}</div>
          <div class="stat-sub">${t('expire_at')}${formatDate(sub.expired_at)}</div>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom:14px;">${t('traffic_log_title')}</h3>
        ${logs.length === 0 ? `<p style="color:var(--text-secondary);font-size:13px;">${t('no_traffic_logs')}</p>` : `
          <div class="list-stack">
            ${logs.map(item => {
              const rowUp = Number(item.u || 0);
              const rowDown = Number(item.d || 0);
              const rowSum = rowUp + rowDown;
              const dateText = item.record_at ? formatDate(item.record_at) : (item.created_at ? formatDate(item.created_at) : '-');
              return `
                <div class="list-item">
                  <div>
                    <strong>${dateText}</strong>
                    <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;">
                      ${t('traffic_up_col')}: ${formatBytes(rowUp)} · ${t('traffic_down_col')}: ${formatBytes(rowDown)}
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span class="tag muted">${t('traffic_rate_col')} ${item.server_rate || '1.0'}x</span>
                    <span class="tag">${t('traffic_sum_col')}: ${formatBytes(rowSum)}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;
  }

  // 新增：个人中心页面
  async function renderProfile() {
    mainView.innerHTML = `<div class="card">...</div>`;
    const [infoRes, commRes] = await Promise.all([
      apiRequest('/api/v1/user/info'),
      apiRequest('/api/v1/user/comm/config')
    ]);

    const user = (infoRes && infoRes.data) || {};
    const comm = (commRes && commRes.data) || {};
    if (user.email) updateAvatarLetter(user.email);

    mainView.innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 style="margin-bottom:14px;">${t('account_info')}</h3>
          <div class="summary-box" style="margin-bottom:16px;">
            <div class="summary-row"><span>${t('email_label')}</span><strong>${user.email || '-'}</strong></div>
            <div class="summary-row"><span>${t('account_created')}</span><span>${user.created_at ? formatDate(user.created_at) : '-'}</span></div>
            <div class="summary-row"><span>${t('balance')}</span><strong>${formatMoney(user.balance || 0)}</strong></div>
            <div class="summary-row"><span>${t('commission_balance')}</span><strong>${formatMoney(user.commission_balance || 0)}</strong></div>
            <div class="summary-row"><span>${t('telegram_bind')}</span><span>${user.telegram_id ? `<span class="tag success">${t('tg_bound')}</span>` : `<span class="tag muted">${t('tg_unbound')}</span>`}</span></div>
          </div>

          <div class="field-group">
            <label class="field-label">${t('transfer_commission')}</label>
            <div style="display:flex;gap:8px;">
              <input type="number" step="0.01" min="0.01" id="transfer-amount-input" class="field-input" placeholder="${t('transfer_amount_ph')}" />
              <button type="button" class="action-btn" id="btn-transfer-commission">${t('transfer_btn')}</button>
            </div>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-bottom:14px;">${t('change_password')}</h3>
          <form id="change-pwd-form" class="modal-form">
            <div class="field-group">
              <label class="field-label">${t('old_password')}</label>
              <input type="password" id="old-pwd-input" class="field-input" required />
            </div>
            <div class="field-group">
              <label class="field-label">${t('new_password')}</label>
              <input type="password" id="new-pwd-input" class="field-input" required />
            </div>
            <div class="field-group">
              <label class="field-label">${t('confirm_password')}</label>
              <input type="password" id="confirm-pwd-input" class="field-input" required />
            </div>
            <button type="submit" class="primary-btn" id="btn-update-pwd">${t('update_password_btn')}</button>
          </form>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-bottom:10px;">${t('notify_settings')}</h3>
        <div class="switch-row">
          <span>${t('remind_expire')}</span>
          <input type="checkbox" id="chk-remind-expire" class="toggle-checkbox" ${user.remind_expire ? 'checked' : ''} />
        </div>
        <div class="switch-row">
          <span>${t('remind_traffic')}</span>
          <input type="checkbox" id="chk-remind-traffic" class="toggle-checkbox" ${user.remind_traffic ? 'checked' : ''} />
        </div>
        <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="action-btn" id="btn-save-notify">${t('save_settings')}</button>
          ${comm.telegram_discuss_link ? `<a href="${comm.telegram_discuss_link}" target="_blank" class="action-btn outline" style="text-decoration:none;">Telegram 群组</a>` : ''}
        </div>
      </div>
    `;

    // 佣金划转
    document.getElementById('btn-transfer-commission').onclick = async () => {
      const yuan = parseFloat(document.getElementById('transfer-amount-input').value);
      if (!yuan || yuan <= 0) {
        showModal('提示', '<p>请输入有效的划转金额</p>');
        return;
      }
      const res = await apiRequest('/api/v1/user/transfer', {
        method: 'POST',
        body: JSON.stringify({ transfer_amount: Math.round(yuan * 100) })
      });
      if (res && !res.error) {
        showModal('成功', '<p>佣金已成功划转至账户余额。</p>');
        renderProfile();
      } else {
        showModal('提示', `<p>${res.message || '划转失败'}</p>`);
      }
    };

    // 修改密码
    document.getElementById('change-pwd-form').onsubmit = async (e) => {
      e.preventDefault();
      const oldPassword = document.getElementById('old-pwd-input').value;
      const newPassword = document.getElementById('new-pwd-input').value;
      const confirmPassword = document.getElementById('confirm-pwd-input').value;
      if (newPassword !== confirmPassword) {
        showModal('提示', '<p>两次输入的新密码不一致</p>');
        return;
      }
      const res = await apiRequest('/api/v1/user/changePassword', {
        method: 'POST',
        body: JSON.stringify({ old_password: oldPassword, new_password: newPassword })
      });
      if (res && !res.error) {
        showModal('成功', '<p>登录密码已修改，请重新登录。</p>');
        clearToken();
        showLoginStage();
      } else {
        showModal('提示', `<p>${res.message || '修改密码失败'}</p>`);
      }
    };

    // 保存通知设置
    document.getElementById('btn-save-notify').onclick = async () => {
      const remindExpire = document.getElementById('chk-remind-expire').checked ? 1 : 0;
      const remindTraffic = document.getElementById('chk-remind-traffic').checked ? 1 : 0;
      const res = await apiRequest('/api/v1/user/update', {
        method: 'POST',
        body: JSON.stringify({ remind_expire: remindExpire, remind_traffic: remindTraffic })
      });
      if (res && !res.error) {
        showModal('成功', '<p>通知提醒设置已保存。</p>');
      } else {
        showModal('提示', `<p>${res.message || '保存失败'}</p>`);
      }
    };
  }

  async function openTicketDetail(ticketId) {
    const res = await apiRequest(`/api/v1/user/ticket/fetch?id=${ticketId}`);
    const data = (res && res.data) || {};
    const ticket = data.ticket || data;
    const messages = data.message || data.messages || [];

    showModal(ticket.subject || t('ticket_support'), `
      <div>
        <div class="msg-thread" id="ticket-thread">
          ${messages.length === 0 ? '<p style="font-size:13px;color:var(--text-secondary);">暂无消息记录</p>' : messages.map(m => `
            <div class="msg-bubble ${m.is_admin ? 'admin' : ''}">
              <div class="msg-meta">${m.is_admin ? '客服 / 管理員' : '我'} · ${formatDate(m.created_at)}</div>
              <div>${m.message || ''}</div>
            </div>
          `).join('')}
        </div>
        ${ticket.status !== 1 ? `
          <form id="ticket-reply-form" class="modal-form">
            <textarea id="ticket-reply-input" class="field-input" placeholder="${t('reply_ph')}" required></textarea>
            <div style="display:flex;gap:10px;">
              <button type="submit" class="primary-btn">${t('send_reply')}</button>
              <button type="button" class="secondary-btn" id="btn-close-ticket">${t('close_ticket')}</button>
            </div>
          </form>
        ` : `<span class="tag muted">${t('status_closed')}</span>`}
      </div>
    `);

    const replyForm = document.getElementById('ticket-reply-form');
    if (replyForm) {
      replyForm.onsubmit = async (e) => {
        e.preventDefault();
        const msg = document.getElementById('ticket-reply-input').value.trim();
        if (!msg) return;
        const rRes = await apiRequest('/api/v1/user/ticket/reply', {
          method: 'POST',
          body: JSON.stringify({ id: ticketId, message: msg })
        });
        if (rRes && !rRes.error) {
          openTicketDetail(ticketId);
        } else {
          showModal('提示', `<p>${rRes.message || '回复失败'}</p>`);
        }
      };

      document.getElementById('btn-close-ticket').onclick = async () => {
        const cRes = await apiRequest('/api/v1/user/ticket/close', {
          method: 'POST',
          body: JSON.stringify({ id: ticketId })
        });
        if (cRes && !cRes.error) {
          closeModal();
          renderTickets();
        }
      };
    }
  }

  function openNewTicketModal() {
    showModal(t('new_ticket'), `
      <form id="new-ticket-form" class="modal-form">
        <div class="field-group">
          <label class="field-label">${t('ticket_subject')}</label>
          <input type="text" id="ticket-subject" class="field-input" placeholder="${t('ticket_subject_ph')}" required />
        </div>
        <div class="field-group">
          <label class="field-label">${t('ticket_level')}</label>
          <select id="ticket-level" class="field-input">
            <option value="0">${t('level_low')}</option>
            <option value="1" selected>${t('level_mid')}</option>
            <option value="2">${t('level_high')}</option>
          </select>
        </div>
        <div class="field-group">
          <label class="field-label">${t('ticket_msg')}</label>
          <textarea id="ticket-message" class="field-input" placeholder="${t('ticket_msg_ph')}" required></textarea>
        </div>
        <div id="ticket-err" class="auth-message hidden"></div>
        <button type="submit" class="primary-btn" id="btn-submit-ticket">${t('submit_ticket')}</button>
      </form>
    `);

    document.getElementById('new-ticket-form').onsubmit = async (e) => {
      e.preventDefault();
      const subject = document.getElementById('ticket-subject').value.trim();
      const level = Number(document.getElementById('ticket-level').value);
      const message = document.getElementById('ticket-message').value.trim();
      const errEl = document.getElementById('ticket-err');
      const btn = document.getElementById('btn-submit-ticket');

      btn.disabled = true;
      const res = await apiRequest('/api/v1/user/ticket/save', {
        method: 'POST',
        body: JSON.stringify({ subject, level, message })
      });
      btn.disabled = false;

      if (res && !res.error) {
        closeModal();
        renderTickets();
      } else {
        errEl.textContent = (res && res.message) || '提交工单失败';
        errEl.classList.remove('hidden');
      }
    };
  }

  async function renderTickets() {
    mainView.innerHTML = `<div class="card">...</div>`;
    const res = await apiRequest('/api/v1/user/ticket/fetch');
    const tickets = (res && res.data) || [];

    mainView.innerHTML = `
      <div class="card">
        <div class="section-header">
          <h3>${t('ticket_support')}</h3>
          <button type="button" class="action-btn" id="btn-open-new-ticket">+ ${t('new_ticket')}</button>
        </div>
        ${tickets.length === 0 ? `<p style="color:var(--text-secondary);font-size:13px;">${t('no_tickets')}</p>` : `
          <div class="list-stack">
            ${tickets.map(item => `
              <div class="list-item">
                <div>
                  <div><strong>${item.subject}</strong></div>
                  <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;">${formatDate(item.created_at)}</div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="tag ${item.status === 1 ? 'muted' : 'warn'}">${item.status === 1 ? t('status_closed') : t('status_open')}</span>
                  <button type="button" class="action-btn outline" onclick="window.__openTicket(${item.id})">${t('view_detail')}</button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;

    document.getElementById('btn-open-new-ticket').onclick = openNewTicketModal;
  }

  window.__openTicket = (id) => openTicketDetail(id);

  
  // 新增：我的邀请页面
  async function renderInvites() {
    mainView.innerHTML = `<div class="card">...</div>`;
    const [inviteRes, infoRes] = await Promise.all([
      apiRequest('/api/v1/user/invite/fetch'),
      apiRequest('/api/v1/user/info')
    ]);

    if (inviteRes.error === 'unauthorized') {
      clearToken();
      showLoginStage();
      return;
    }

    const data = (inviteRes && inviteRes.data) || {};
    const codes = Array.isArray(data.codes) ? data.codes : (Array.isArray(data) ? data : []);
    const stat = data.stat || {};
    const user = (infoRes && infoRes.data) || {};

    const invitedCount = stat.invited_count ?? stat.count ?? user.invite_user_count ?? codes.reduce((acc, c) => acc + Number(c.pv || c.used || 0), 0);
    const commissionBalance = stat.commission_balance ?? user.commission_balance ?? 0;
    const commissionRate = stat.commission_rate ?? data.commission_rate ?? user.commission_rate;

    const firstCode = codes.length > 0 ? (codes[0].code || codes[0]) : '';
    const originUrl = window.location.origin + window.location.pathname;
    const inviteUrl = firstCode ? `${originUrl}#/register?code=${encodeURIComponent(firstCode)}` : `${originUrl}#/register`;

    mainView.innerHTML = `
      <div class="grid-3">
        <div class="card">
          <div class="stat-label">${t('invited_users_count')}</div>
          <div class="stat-value">${invitedCount}</div>
          <div class="stat-sub">${commissionRate !== undefined && commissionRate !== null ? `${t('commission_rate_label')}：${commissionRate}%` : t('invite_title')}</div>
        </div>
        <div class="card">
          <div class="stat-label">${t('commission_balance')}</div>
          <div class="stat-value">${formatMoney(commissionBalance)}</div>
          <div class="stat-sub">${t('balance')}：${formatMoney(user.balance || 0)}</div>
        </div>
        <div class="card">
          <div class="stat-label">${t('invite_link_label')}</div>
          <div class="sub-box" style="margin-top:8px;">
            <input type="text" id="invite-url-input" class="sub-input" readonly value="${inviteUrl}" />
            <button type="button" class="action-btn" id="copy-invite-btn">${t('copy_link')}</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="section-header">
          <h3>${t('invite_codes_list')}</h3>
          <button type="button" class="action-btn" id="btn-generate-invite">+ ${t('generate_invite_code')}</button>
        </div>
        ${codes.length === 0 ? `<p style="color:var(--text-secondary);font-size:13px;">${t('no_invite_codes')}</p>` : `
          <div class="list-stack">
            ${codes.map((c, idx) => {
              const codeStr = typeof c === 'string' ? c : (c.code || '');
              const usedCount = typeof c === 'object' ? (c.pv ?? c.used ?? 0) : 0;
              return `
                <div class="list-item">
                  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                    <span class="invite-code-pill">${codeStr}</span>
                    <span class="tag muted">PV / ${usedCount}</span>
                  </div>
                  <button type="button" class="action-btn outline" data-copy-code="${idx}">${t('copy_link')}</button>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;

    document.getElementById('copy-invite-btn').onclick = () => {
      const input = document.getElementById('invite-url-input');
      input.select();
      navigator.clipboard.writeText(input.value).catch(() => {});
      showModal(t('copied'), `<p>${t('invite_copied')}</p>`);
    };

    document.querySelectorAll('[data-copy-code]').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute('data-copy-code'));
        const item = codes[idx];
        const codeStr = typeof item === 'string' ? item : (item && item.code) || '';
        const link = `${originUrl}#/register?code=${encodeURIComponent(codeStr)}`;
        navigator.clipboard.writeText(link).catch(() => {});
        showModal(t('copied'), `<p>${t('invite_copied')}</p>`);
      };
    });

    document.getElementById('btn-generate-invite').onclick = async () => {
      const btn = document.getElementById('btn-generate-invite');
      btn.disabled = true;
      const res = await apiRequest('/api/v1/user/invite/save', { method: 'POST' });
      btn.disabled = false;
      if (res && !res.error) {
        showModal('成功', `<p>${t('invite_code_created')}</p>`);
        renderInvites();
      } else {
        showModal('提示', `<p>${res.message || '生成邀请码失败'}</p>`);
      }
    };
  }

  // 新增：使用文档页面
  async function renderDocs() {
    mainView.innerHTML = `<div class="card">...</div>`;
    const res = await apiRequest('/api/v1/user/knowledge/fetch');

    if (res.error === 'unauthorized') {
      clearToken();
      showLoginStage();
      return;
    }

    const rawData = res && res.data;
    let docsList = [];
    if (Array.isArray(rawData)) {
      docsList = rawData;
    } else if (rawData && typeof rawData === 'object') {
      Object.keys(rawData).forEach((cat) => {
        const group = rawData[cat];
        if (Array.isArray(group)) {
          group.forEach((item) => {
            docsList.push({ ...item, category: item.category || cat });
          });
        }
      });
    }

    if (docsList.length === 0) {
      mainView.innerHTML = `<div class="card"><h3 style="margin-bottom:10px;">${t('docs_title')}</h3><p style="color:var(--text-secondary);font-size:13px;">${t('no_docs')}</p></div>`;
      return;
    }

    mainView.innerHTML = `
      <div class="doc-layout">
        <div class="card doc-sidebar" id="doc-sidebar">
          <h3 style="margin-bottom:6px;">${t('docs_title')}</h3>
          ${docsList.map((d, idx) => `
            <button type="button" class="doc-nav-btn ${idx === 0 ? 'active' : ''}" data-doc-idx="${idx}">
              <div>${d.title || '未命名文档'}</div>
              ${d.category ? `<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">${d.category}</div>` : ''}
            </button>
          `).join('')}
        </div>
        <div class="card" id="doc-detail-card"></div>
      </div>
    `;

    const renderDocDetail = async (docItem) => {
      const detailCard = document.getElementById('doc-detail-card');
      let bodyText = docItem.body || docItem.content || '';
      if (!bodyText && docItem.id) {
        const detailRes = await apiRequest(`/api/v1/user/knowledge/fetch?id=${docItem.id}`);
        const dData = (detailRes && detailRes.data) || {};
        bodyText = dData.body || dData.content || '';
      }
      const updatedTs = docItem.updated_at || docItem.created_at;
      detailCard.innerHTML = `
        <div class="section-header" style="margin-bottom:12px;">
          <div>
            <h2 style="font-size:20px;">${docItem.title || t('docs_title')}</h2>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;">
              ${docItem.category ? `${t('doc_category_label')}：${docItem.category}` : ''}
              ${updatedTs ? `${docItem.category ? ' · ' : ''}${t('doc_updated_at')}${formatDate(updatedTs)}` : ''}
            </div>
          </div>
        </div>
        <hr style="border:none;border-top:1px solid var(--border-divider);margin-bottom:16px;" />
        <div class="doc-content">${bodyText || t('select_doc_hint')}</div>
      `;
    };

    document.querySelectorAll('.doc-nav-btn').forEach((btn) => {
      btn.onclick = () => {
        document.querySelectorAll('.doc-nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const idx = Number(btn.getAttribute('data-doc-idx'));
        renderDocDetail(docsList[idx]);
      };
    });

    renderDocDetail(docsList[0]);
  }

  function handleRoute() {
    if (!getToken()) {
      showLoginStage();
      return;
    }
    const route = window.location.hash.replace('#/', '') || 'dashboard';
    document.querySelectorAll('.sub-nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.route === route);
    });
    switch (route) {
      case 'subscribe': return renderSubscribe();
      case 'nodes': return renderNodes();
      case 'invites': return renderInvites();
      case 'docs': return renderDocs();
      case 'orders': return renderOrders();
      case 'traffic': return renderTraffic();
      case 'tickets': return renderTickets();
      case 'profile': return renderProfile();
      default: return renderDashboard();
    }
  }

  const urlParams = new URLSearchParams(window.location.search);
  const queryToken = urlParams.get('token') || urlParams.get('auth_data');
  if (queryToken) {
    setToken(queryToken);
    window.history.replaceState({}, document.title, window.location.pathname + '#/dashboard');
  }

  window.addEventListener('hashchange', handleRoute);
  applyStaticI18n();

  if (getToken()) {
    showDashboardStage();
  } else {
    showLoginStage();
  }
})();
