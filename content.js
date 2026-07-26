(() => {
  'use strict';

  const ORIGINAL_TEXT = 'data-claude-zh-original-text';
  const ORIGINAL_ATTR = 'data-claude-zh-original-';
  const UI_SELECTOR = [
    'button', 'label', 'nav', 'header', 'aside',
    '[role="button"]', '[role="menuitem"]', '[role="menu"]', '[role="tab"]',
    '[role="dialog"]', '[role="tooltip"]', '[role="status"]',
    '[data-testid*="sidebar"]', '[data-testid*="composer"]', '[data-testid*="header"]'
  ].join(',');
  const SKIP_SELECTOR = 'script, style, noscript, textarea, [contenteditable], code, pre';
  const ATTRIBUTES = ['aria-label', 'title', 'placeholder', 'alt'];

  // 只匹配完整的界面文案，避免对用户问题或 Claude 回复进行机器翻译。
  const DICTIONARY = new Map(Object.entries({
    'New chat': '新建对话',
    'New conversation': '新建对话',
    'New': '新建',
    'Home': '主页',
    'Code': '代码',
    'Chats and tasks': '聊天与任务',
    'Scheduled': '已安排',
    'Pinned': '已固定',
    'Recents': '最近使用',
    'View all': '查看全部',
    'Design': '设计',
    'Labs': '实验室',
    'Let’s noodle': '一起想想吧',
    "Let's noodle": '一起想想吧',
    'Chat': '聊天',
    'Search chats': '搜索对话',
    'Search': '搜索',
    'Projects': '项目',
    'Artifacts': '作品',
    'Settings': '设置',
    'General': '通用',
    'Language': '语言',
    'Help & Support': '帮助与支持',
    'Help': '帮助',
    'Get help': '获取帮助',
    'Account': '账户',
    'Log out of all devices': '退出所有设备',
    'Log out': '退出登录',
    'To delete your account, please cancel your Claude Max subscription first.': '如需删除账户，请先取消 Claude Max 订阅。',
    'Delete account': '删除账户',
    'Organization ID': '组织 ID',
    'Copy organization ID': '复制组织 ID',
    'Trusted devices': '受信任设备',
    'Devices that can control your local machine through remote sessions.': '可通过远程会话控制你本机的设备。',
    'Device': '设备',
    'Added': '添加时间',
    'No trusted devices.': '没有受信任设备。',
    'Active sessions': '活跃会话',
    'Location': '位置',
    'Created': '创建时间',
    'Updated': '更新时间',
    'Current': '当前',
    'Previous page': '上一页',
    'Next page': '下一页',
    'Profile': '个人资料',
    'Upgrade': '升级',
    'Upgrade plan': '升级套餐',
    'Manage plan': '管理套餐',
    'Current plan': '当前套餐',
    'Manage subscription': '管理订阅',
    'Payment method': '付款方式',
    'Invoices': '账单记录',
    'View all plans': '查看全部套餐',
    'Get apps and extensions': '获取应用和扩展',
    'Start a new chat': '开始新对话',
    'What can I help you with?': '有什么可以帮你？',
    'How can I help you today?': '今天有什么可以帮你？',
    'Message Claude': '向 Claude 发送消息',
    'Ask Claude': '询问 Claude',
    'Send message': '发送消息',
    'Send': '发送',
    'Stop generating': '停止生成',
    'Regenerate': '重新生成',
    'Retry': '重试',
    'Continue': '继续',
    'Copy': '复制',
    'Copied': '已复制',
    'Edit': '编辑',
    'Delete': '删除',
    'Rename': '重命名',
    'Share': '分享',
    'Export': '导出',
    'Download': '下载',
    'Save': '保存',
    'Cancel': '取消',
    'Close': '关闭',
    'Click to collapse': '点击收起',
    'Drag to resize': '拖动以调整大小',
    'Drag to pin': '拖动以固定',
    'Back': '返回',
    'Next': '下一步',
    'Done': '完成',
    'Submit': '提交',
    'Confirm': '确认',
    'Clear': '清除',
    'Attach': '附加文件',
    'Add files': '添加文件',
    'Upload file': '上传文件',
    'Choose file': '选择文件',
    'Remove attachment': '移除附件',
    'Drag and drop files here': '将文件拖放到此处',
    'Voice mode': '语音模式',
    'Enable voice mode': '启用语音模式',
    'Recent chats': '最近对话',
    'Today': '今天',
    'Yesterday': '昨天',
    'This week': '本周',
    'This month': '本月',
    'Sign out': '退出登录',
    'Log out': '退出登录',
    'Sign in': '登录',
    'Continue with Google': '使用 Google 继续',
    'Continue with email': '使用电子邮箱继续',
    'Email address': '电子邮箱地址',
    'Continue with SSO': '使用 SSO 继续',
    'Personal': '个人版',
    'Team': '团队版',
    'Billing': '账单',
    'Usage': '用量',
    'Usage limits': '用量限制',
    'Weekly limit': '每周限额',
    'Reset time': '重置时间',
    'Privacy': '隐私',
    'Data & privacy': '数据与隐私',
    'Privacy settings': '隐私设置',
    'Improve Claude': '帮助改进 Claude',
    'Help improve Claude': '帮助改进 Claude',
    'Allow Anthropic to use your chats to improve Claude.': '允许 Anthropic 使用你的聊天内容来改进 Claude。',
    'Manage cookies': '管理 Cookie',
    'Cookie settings': 'Cookie 设置',
    'Export data': '导出数据',
    'Download your data': '下载你的数据',
    'Delete conversations': '删除对话',
    'Incognito chats': '无痕对话',
    'Terms of Service': '服务条款',
    'Keyboard shortcuts': '键盘快捷键',
    'Appearance': '外观',
    'Personal profile': '个人资料',
    'Profile': '个人资料',
    'Avatar': '头像',
    'Randomize avatar': '随机生成头像',
    'Clear avatar': '清除头像',
    'Full name': '全名',
    'What should Claude call you?': '希望 Claude 如何称呼你？',
    'Display name': '显示名称',
    'What best describes your work?': '哪项最符合你的工作？',
    'Select': '选择',
    'Instructions for Claude': '给 Claude 的指示',
    'Claude will keep these in mind across chats and Cowork within': 'Claude 会在聊天和 Cowork 中记住这些指示，并遵守',
    'Claude will keep these in mind across chats and Cowork within Anthropic’s guidelines.': 'Claude 会在符合 Anthropic 指南的前提下，在聊天和 Cowork 中记住这些指示。',
    "Claude will keep these in mind across chats and Cowork within Anthropic's guidelines.": 'Claude 会在符合 Anthropic 指南的前提下，在聊天和 Cowork 中记住这些指示。',
    "Anthropic's guidelines.": 'Anthropic 指南。',
    'Preferences': '偏好设置',
    'Chat font': '聊天字体',
    'Anthropic Serif': 'Anthropic 衬线体',
    'Motion': '动效',
    'Reduce animation in streaming responses and other interface elements.': '减少流式回复和其他界面元素的动画效果。',
    'Reduced': '减少动效',
    'Voice': '语音',
    'Chinese (Simplified)': '中文（简体）',
    'Style': '风格',
    'Speed': '速度',
    'Normal': '正常',
    'Notifications': '通知',
    'Response completions': '回复完成通知',
    'Get notified when Claude has finished a response. Useful for long-running tasks.': '当 Claude 完成回复时通知你，适用于耗时较长的任务。',
    'Code notifications': '代码通知',
    'Claude can choose to notify you about important updates from a Code session.': 'Claude 可以就代码会话中的重要更新通知你。',
    'Code permission requests': '代码权限请求',
    'Get a push notification when Claude needs your approval to run a command in a Code session.': '当 Claude 需要你批准在代码会话中运行命令时，向你发送推送通知。',
    'Emails from Claude Code on the web': '来自网页版 Claude Code 的邮件',
    'Get an email when Claude Code on the web has finished building or needs your response.': '当网页版 Claude Code 完成构建或需要你的回复时，向你发送邮件。',
    'Dispatch messages': '调度消息',
    'Get a push notification on your phone when Claude messages you in Dispatch.': '当 Claude 在调度中向你发送消息时，向你的手机发送推送通知。',
    'Customize': '自定义',
    'Skills': '技能',
    'Connectors': '连接器',
    'Plugins': '插件',
    'Memory': '记忆',
    'Capabilities': '功能',
    'Web search': '网络搜索',
    'Code execution': '代码执行',
    'Research': '研究',
    'Enable': '启用',
    'Enabled': '已启用',
    'Disabled': '已禁用',
    'On': '开',
    'Off': '关',
    'Claude Code': 'Claude Code',
    'Cowork': '协作',
    'Claude in Chrome': 'Chrome 中的 Claude',
    'e.g. keep explanations brief and to the point': '例如：让解释简短、切中要点',
    'Personalization': '个性化',
    'Custom instructions': '自定义指示',
    'Display': '显示',
    'Font size': '字体大小',
    'Compact': '紧凑',
    'Share feedback': '分享反馈',
    'Light': '浅色',
    'Dark': '深色',
    'System': '跟随系统',
    'Select model': '选择模型',
    'Choose a model': '选择模型',
    'Create project': '创建项目',
    'Project knowledge': '项目知识库',
    'No chats yet': '还没有对话',
    'Loading...': '正在加载…',
    'Thinking...': '思考中…',
    'Error': '错误',
    'Something went wrong': '发生了一些问题',
    'Try again': '再试一次',
    'You have reached your limit': '你已达到使用上限',
    'Learn more': '了解更多',
    'Report a problem': '报告问题',
    'Skip to content': '跳至内容',

    // 隐私、用量与产品设置
    'Anthropic believes in transparent data practices.': 'Anthropic 重视透明的数据使用方式。',
    'Learn how your information is protected when using Anthropic products, and visit our': '了解使用 Anthropic 产品时你的信息如何受到保护，并访问我们的',
    'Privacy Center': '隐私中心',
    'Privacy Policy': '隐私政策',
    'for more details.': '以了解更多详情。',
    'How we protect your data': '我们如何保护你的数据',
    'How we use your data': '我们如何使用你的数据',
    'Location metadata': '位置元数据',
    'Allow Claude to use coarse location metadata (city/region) to improve product experiences.': '允许 Claude 使用粗略的位置元数据（城市/地区）来改进产品体验。',
    'Help improve our AI models': '帮助改进我们的 AI 模型',
    'Allow the use of your chats and coding sessions to train and improve Anthropic AI models.': '允许使用你的聊天和代码会话来训练及改进 Anthropic AI 模型。',
    'Your data': '你的数据',
    'Shared chats': '已分享的对话',
    'Shared artifacts': '已分享的作品',
    'Memory preferences': '记忆偏好设置',
    'Plan usage limits': '套餐用量限制',
    'Max (20x)': 'Max（20 倍）',
    'Current session': '当前会话',
    'Weekly limits': '每周限制',
    'Fable 5 is still included with your Max plan.': 'Fable 5 仍包含在你的 Max 套餐中。',
    'If you see a prompt to set up usage credits for it, restart Claude Code.': '如果看到为它设置用量额度的提示，请重启 Claude Code。',
    'Learn more about usage limits': '了解更多用量限制',
    'All models': '所有模型',
    'Fable': 'Fable',
    'Last updated: just now': '最后更新：刚刚',
    'Usage credits': '用量额度',
    'Turn on usage credits to keep using Claude if you hit a plan limit.': '开启用量额度后，即使达到套餐限制也可以继续使用 Claude。',

    // 通用、作品与代码执行
    'Tool access mode': '工具访问模式',
    'Controls how connector tools are loaded in new conversations.': '控制在新对话中如何加载连接器工具。',
    'Tools already loaded': '已加载的工具',
    'Connector search': '连接器搜索',
    'Let Claude search the connector directory and surface ones relevant to your conversation.': '允许 Claude 搜索连接器目录，并显示与你的对话相关的连接器。',
    'Switch models when a message is flagged': '消息被标记时切换模型',
    'When safety measures flag a message, automatically switch to a different model to keep chatting. When off, your chat will pause instead.': '当安全措施标记某条消息时，自动切换到其他模型以继续聊天。关闭后，聊天将暂停。',
    'Visuals': '可视化',
    'Generate code, documents, and designs in a dedicated window alongside your conversation.': '在对话旁的专用窗口中生成代码、文档和设计。',
    'AI-powered artifacts': 'AI 驱动的作品',
    'Build apps and interactive documents that use Claude inside the artifact.': '构建在作品内部使用 Claude 的应用和交互式文档。',
    'Inline visualizations': '内嵌可视化',
    'Allow Claude to generate interactive visualizations, charts, and diagrams directly in the conversation.': '允许 Claude 直接在对话中生成交互式可视化、图表和示意图。',
    'Code execution and file creation': '代码执行与文件创建',
    'Cloud code execution and file creation': '云端代码执行与文件创建',
    'Claude can execute code on a server and create and edit docs, spreadsheets, presentations, PDFs, and data reports. Required for skills.': 'Claude 可以在服务器上执行代码，并创建和编辑文档、电子表格、演示文稿、PDF 和数据报告。技能需要此功能。',
    'Allow network egress': '允许网络访问',
    'Give Claude network access to install packages and libraries in order to perform advanced data analysis, custom visualizations, and specialized file processing. Monitor chats closely as this comes with': '授予 Claude 网络访问权限，以安装软件包和库来进行高级数据分析、自定义可视化和专门的文件处理。此功能存在',
    'security risks': '安全风险',
    'Domain allowlist': '域名允许列表',
    'Choose which domains the sandbox can access': '选择沙盒可以访问哪些域名',
    'All domains': '所有域名',
    'Claude can access all domains on the internet.': 'Claude 可以访问互联网上的所有域名。',
    'Skills have moved to': '技能已迁移至',

    // Claude Code 设置
    'Classify session states': '分类会话状态',
    'Allow Claude to automatically classify sessions as blocked, ready for review, or done. Classifying sessions counts towards your plan usage. Applies to new sessions.': '允许 Claude 自动将会话分类为受阻、可供审查或已完成。分类会话会计入你的套餐用量，适用于新会话。',
    'When safety measures flag a message, automatically switch to a different model to keep chatting. When off, your session will pause instead. Applies to web and remote sessions.': '当安全措施标记某条消息时，自动切换到其他模型以继续聊天。关闭后，会话将暂停，适用于网页和远程会话。',
    'Code appearance': '代码外观',
    'Claude Light': 'Claude 浅色',
    'Claude Dark': 'Claude 深色',
    'Code font': '代码字体',
    'Set a custom monospace font for code and terminal.': '为代码和终端设置自定义等宽字体。',
    'e.g. JetBrains Mono': '例如：JetBrains Mono',
    'High-contrast dark theme': '高对比度深色主题',
    'Use a darker, near-black background when dark mode is on.': '启用深色模式时使用更深、接近黑色的背景。',
    'Interface font': '界面字体',
    'Font for the Claude Code interface — menus, sidebar, and chat.': 'Claude Code 界面（菜单、侧栏和聊天）使用的字体。',
    'Transcript text size': '对话文字大小',
    'Size of the conversation transcript text.': '对话记录文字的大小。',
    'Transcript width': '对话宽度',
    'Maximum width of the transcript and composer columns.': '对话记录和编辑器栏的最大宽度。',
    'Pull requests': '拉取请求',
    'Branch prefix': '分支前缀',
    'Prefix added to branch names for both local and cloud sessions': '为本地和云端会话的分支名称添加的前缀',
    'Create pull requests automatically': '自动创建拉取请求',
    'When Claude pushes changes to a branch, it automatically opens a pull request without asking first. Applies to remote sessions only.': '当 Claude 将更改推送到分支时，会自动创建拉取请求，无需事先询问。仅适用于远程会话。',
    'Autofix pull requests': '自动修复拉取请求',
    'When you create a pull request, Claude automatically monitors it for CI failures and review comments, then responds proactively. Claude may post comments on your behalf.': '创建拉取请求后，Claude 会自动监控 CI 失败和审查评论并主动响应。Claude 可能会代表你发布评论。',
    'Authorization tokens': '授权令牌',
    'Created when you sign in to Claude Code. Revoke a token to sign out from that device.': '登录 Claude Code 时创建。撤销令牌可从该设备退出登录。',
    'Application': '应用',
    'Scopes': '权限范围',
    'Delete sessions stored by Anthropic': '删除由 Anthropic 存储的会话',
    "Permanently delete Anthropic's server-side copies of your Claude Code sessions. Sessions stored locally on your computer aren't affected. Claude Code on the web sessions are managed separately — go to Claude Code.": '永久删除 Anthropic 服务器端保存的 Claude Code 会话副本。你电脑本地保存的会话不受影响。网页版 Claude Code 会话单独管理，请前往 Claude Code。',
    'Sharing settings': '分享设置',
    'Control how your claude.ai/code sessions are shared.': '控制如何分享你的 claude.ai/code 会话。',
    'Global instructions': '全局指示',
    'Instructions here apply to all Cowork sessions. Use this for preferences, conventions, or context that Claude should always know.': '此处的指示适用于所有协作会话。可用于设置 Claude 应始终知晓的偏好、规范或上下文。',

    // Claude in Chrome、连接器与记忆
    'Claude in Chrome settings': 'Chrome 中的 Claude 设置',
    'Beta': '测试版',
    'Enable Claude in Chrome': '启用 Chrome 中的 Claude',
    'Use Claude in your browser with the Claude in Chrome extension. This setting only affects the extension.': '通过 Claude in Chrome 扩展在浏览器中使用 Claude。此设置仅影响该扩展。',
    'Site permissions': '网站权限',
    'These permissions apply to Claude in Chrome and the in-app Browser in Claude Code Desktop.': '这些权限适用于 Chrome 中的 Claude 和 Claude Code 桌面版中的内置浏览器。',
    'Default for all sites': '所有网站的默认设置',
    'Choose whether Claude works on all sites by default': '选择是否默认让 Claude 在所有网站上运行',
    'Allow all sites': '允许所有网站',
    'Claude works everywhere except sites you block below': '除下方屏蔽的网站外，Claude 可以在所有网站上运行',
    'Blocked sites': '已屏蔽的网站',
    'Claude cannot be used on these sites': '无法在这些网站上使用 Claude',
    'Domain': '域名',
    'No sites added yet.': '尚未添加网站。',
    'Popular': '热门',
    'Connector': '连接器',
    'Type': '类型',
    'Status': '状态',
    'Connected': '已连接',
    'Give Claude role-level expertise with plugins': '通过插件为 Claude 提供角色级专业能力',
    'Search and reference chats': '搜索并引用聊天内容',
    'Allow Claude to search for relevant details in past chats.': '允许 Claude 在过往聊天中搜索相关细节。',
    'Generate memory from chats': '从聊天中生成记忆',
    'Allow Claude to generate memory from your chats.': '允许 Claude 从你的聊天中生成记忆。',

    // Routines、Dispatch 与对话菜单
    'Routines': '例行任务',
    'Create templated routines that can be kicked off on schedule, by API, or webhook.': '创建可按计划、API 或 Webhook 启动的模板化例行任务。',
    'New routine': '新建例行任务',
    'What do you want automated?': '你想自动化什么？',
    'Summarize my open PRs every weekday morning': '每个工作日早晨汇总我未关闭的 PR',
    'Triage new issues and flag duplicates each morning': '每天早晨分类新问题并标记重复项',
    'Draft release notes whenever a PR merges': '每当 PR 合并时起草发布说明',
    'Draft routine': '起草例行任务',
    'No routines yet.': '还没有例行任务。',
    'Or start from a template': '或从模板开始',
    'Briefing': '简报',
    'Summary of your calendar, emails, and messages.': '汇总你的日历、电子邮件和消息。',
    'Runs weekdays at 20:30 GMT+8': '工作日 GMT+8 20:30 运行',
    'Works with Google Calendar · Gmail · Slack': '支持 Google 日历 · Gmail · Slack',
    'Email triage': '邮件分类',
    'Summarize and prioritize your inbox, with draft responses for urgent items.': '汇总并确定收件箱优先级，为紧急事项起草回复。',
    'Runs weekdays at 23:00 GMT+8': '工作日 GMT+8 23:00 运行',
    'Works with Gmail': '支持 Gmail',
    'System health check': '系统健康检查',
    'Monitor infrastructure and services for errors, outages, and performance issues.': '监控基础设施和服务的错误、故障和性能问题。',
    'Runs daily at 20:00 GMT+8': '每天 GMT+8 20:00 运行',
    'Works with PagerDuty · Datadog · Sentry': '支持 PagerDuty · Datadog · Sentry',
    'Issue triage': '问题分类',
    'Review and categorize incoming issues, bugs, and feature requests.': '审查并分类收到的问题、错误和功能请求。',
    'Runs weekdays at 23:30 GMT+8': '工作日 GMT+8 23:30 运行',
    'Works with Linear': '支持 Linear',
    'PR review digest': 'PR 审查摘要',
    'Overview of open PRs, review status, and what needs attention.': '概览未关闭的 PR、审查状态及需要关注的事项。',
    'Runs Tuesday to Saturday at 2:00 AM GMT+8': '每周二至周六 GMT+8 凌晨 2:00 运行',
    'Dependency update check': '依赖更新检查',
    'Scan for outdated packages, security patches, and breaking changes.': '扫描过期的软件包、安全补丁和破坏性变更。',
    'Release notes drafter': '发布说明起草助手',
    'Draft user-facing release notes each time a PR merges to the main branch.': '每当 PR 合并到主分支时，起草面向用户的发布说明。',
    'Flaky test tracker': '不稳定测试跟踪器',
    'Find tests that pass and fail intermittently across recent CI runs.': '查找在最近 CI 运行中时而通过、时而失败的测试。',
    'Mobile notifications': '移动通知',
    'Outputs': '输出',
    'Files Claude shares will appear here.': 'Claude 分享的文件将显示在这里。',
    'Dispatch to Claude and check in from anywhere—a task, a code session, in one continuous thread.': '将任务或代码会话派发给 Claude，并可随时在同一连续任务中查看进度。',
    'Pin': '固定',
    'Mark as unread': '标记为未读',
    'Add to project': '添加到项目',
    'allow': '允许',
    'full_egress': '完全网络访问',
    'claude-light': 'Claude 浅色',
    'claude-dark': 'Claude 深色',
  }));

  let enabled = true;
  let scheduled = false;

  function normalized(value) {
    return value.replace(/\s+/g, ' ').trim();
  }

  function translated(value) {
    const source = normalized(value);
    const exact = DICTIONARY.get(source);
    if (exact) return exact;

    const page = source.match(/^Page (\d+) of (\d+)$/);
    if (page) return `第 ${page[1]} 页，共 ${page[2]} 页`;

    const range = source.match(/^Showing (\d+)[–-](\d+) of (\d+)$/);
    if (range) return `显示第 ${range[1]}–${range[2]} 条，共 ${range[3]} 条`;

    const used = source.match(/^(\d+)% used$/);
    if (used) return `已使用 ${used[1]}%`;

    const resetIn = source.match(/^Resets in (.+)$/);
    if (resetIn) return `将在 ${translateTime(resetIn[1])} 后重置`;

    const resetAt = source.match(/^Resets (.+)$/);
    if (resetAt) return `于 ${translateTime(resetAt[1])} 重置`;

    const connected = source.match(/^Connected (.+) ago$/);
    if (connected) return `于 ${translateTime(connected[1])} 前连接`;

    return undefined;
  }

  function translateTime(value) {
    return value
      .replace(/Monday/g, '周一').replace(/Tuesday/g, '周二').replace(/Wednesday/g, '周三')
      .replace(/Thursday/g, '周四').replace(/Friday/g, '周五').replace(/Saturday/g, '周六').replace(/Sunday/g, '周日')
      .replace(/Mon\b/g, '周一').replace(/Tue\b/g, '周二').replace(/Wed\b/g, '周三')
      .replace(/Thu\b/g, '周四').replace(/Fri\b/g, '周五').replace(/Sat\b/g, '周六').replace(/Sun\b/g, '周日')
      .replace(/hours?\b/g, '小时').replace(/hrs?\b/g, '小时')
      .replace(/minutes?\b/g, '分钟').replace(/mins?\b/g, '分钟')
      .replace(/days?\b/g, '天').replace(/day\b/g, '天');
  }

  function isUiElement(element) {
    if (!(element instanceof Element) || element.closest(SKIP_SELECTOR)) return false;
    if (element.closest(UI_SELECTOR)) return true;

    // Routines、用量、作品等页面的主体不是按钮/菜单结构。主内容可翻译，
    // 但排除语义化的聊天消息容器，避免修改对话内容。
    return Boolean(element.closest('main')) && !element.closest(
      'article, [role="article"], [data-testid*="message"], [data-testid*="conversation"], [data-testid*="chat-message"]'
    );
  }

  function applyText(node) {
    const parent = node.parentElement;
    if (!parent || !isUiElement(parent)) return;
    const source = node.nodeValue;
    const target = translated(source);
    if (target && source !== target) {
      parent.setAttribute(ORIGINAL_TEXT, source);
      node.nodeValue = source.replace(source.trim(), target);
    }
  }

  function restoreText(node) {
    const parent = node.parentElement;
    if (!parent || !parent.hasAttribute(ORIGINAL_TEXT)) return;
    node.nodeValue = parent.getAttribute(ORIGINAL_TEXT);
    parent.removeAttribute(ORIGINAL_TEXT);
  }

  function applyAttributes(element) {
    if (!isUiElement(element) && !element.matches('input, textarea, img')) return;
    for (const attribute of ATTRIBUTES) {
      const source = element.getAttribute(attribute);
      const target = source && translated(source);
      if (target && source !== target) {
        element.setAttribute(`${ORIGINAL_ATTR}${attribute}`, source);
        element.setAttribute(attribute, target);
      }
    }
  }

  function restoreAttributes(element) {
    for (const attribute of ATTRIBUTES) {
      const marker = `${ORIGINAL_ATTR}${attribute}`;
      if (element.hasAttribute(marker)) {
        element.setAttribute(attribute, element.getAttribute(marker));
        element.removeAttribute(marker);
      }
    }
  }

  function localize(root = document.body) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(applyText);
    const elements = root instanceof Element ? [root, ...root.querySelectorAll('*')] : [...document.querySelectorAll('*')];
    elements.forEach(applyAttributes);
  }

  function restore() {
    document.querySelectorAll(`[${ORIGINAL_TEXT}]`).forEach((element) => {
      const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
      if (textNode) restoreText(textNode);
    });
    document.querySelectorAll(`[${ORIGINAL_ATTR}aria-label], [${ORIGINAL_ATTR}title], [${ORIGINAL_ATTR}placeholder], [${ORIGINAL_ATTR}alt]`)
      .forEach(restoreAttributes);
  }

  function scheduleLocalization() {
    if (!enabled || scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      localize();
    });
  }

  const observer = new MutationObserver(scheduleLocalization);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  chrome.storage.sync.get({ enabled: true }, ({ enabled: storedEnabled }) => {
    enabled = storedEnabled;
    if (enabled) scheduleLocalization();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync' || !changes.enabled) return;
    enabled = changes.enabled.newValue;
    if (enabled) scheduleLocalization();
    else restore();
  });

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type === 'claude-zh-refresh') {
      if (enabled) scheduleLocalization();
      sendResponse({ enabled, entries: DICTIONARY.size });
    }
  });
})();
