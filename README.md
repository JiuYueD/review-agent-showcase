# 复盘 Agent 公开展示页

这是一个纯静态展示站，用于公开说明“复盘 Agent”的作用、流程、能力边界与隐私设计。

- 不包含任何 Hermes、飞书或模型凭据。
- 不连接真实 API、数据目录或飞书机器人。
- 演示对话仅为浏览器中的预设内容，不会发送、收集或保存访客输入。

## 本地预览

```bash
cd /Users/jiuyue/Desktop/Myproject/review-agent-showcase
python3 -m http.server 8080
```

在浏览器打开 `http://localhost:8080`。
