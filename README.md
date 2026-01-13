# AI Reinforcement Learning Personality Test

> **测测你的“强化学习”人格是哪一种？**
> 一个基于 React + Vite 构建的沉浸式心理测试应用，将你的生活决策映射为 AI 的核心参数（Epsilon, Alpha, Gamma）。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.x-61dafb.svg)
![Vite](https://img.shields.io/badge/Vite-5.x-646cff.svg)

## 📖 项目简介

这是一个纯前端的 Web 应用，旨在通过趣味化的方式科普**强化学习 (Reinforcement Learning)** 的核心概念。

用户通过回答 9 道关于生活、学习、游戏的二选一题目，系统会分析其行为模式，计算出三个维度的得分：
1.  **探索率 (Epsilon)**: 你是喜欢循规蹈矩，还是探索未知？
2.  **学习率 (Alpha)**: 面对变化，你是坚持旧习，还是快速适应？
3.  **折扣因子 (Gamma)**: 你是活在当下，还是着眼未来？

最终生成一张**个性化的人格卡片**，包含专属勋章、雷达图分析和 AI 评语。

## ✨ 核心功能

*   **沉浸式答题体验**：基于 Framer Motion 的丝滑卡片切换动画。
*   **动态抽题系统**：内置题库池，每次测试随机抽取不同组合，保持新鲜感。
*   **专业可视化**：使用 Recharts 绘制标准化的参数雷达图。
*   **个性化生成**：支持输入昵称，生成专属结果页。
*   **正向赋能**：精心设计的 6 种正向人格画像（如“破局者”、“守望者”），拒绝负面标签。

## 🛠️ 技术栈

*   **Core**: React 18, Vite
*   **Styling**: Tailwind CSS
*   **Animation**: Framer Motion
*   **Charts**: Recharts
*   **Icons**: Lucide React

## 🚀 快速开始

### 环境要求
*   Node.js >= 16

### 安装与运行

1.  **克隆项目**
    ```bash
    git clone https://github.com/your-repo/ai-personality-test.git
    cd ai-personality-test
    ```

2.  **安装依赖**
    ```bash
    cd web-app
    npm install
    ```

3.  **启动开发服务器**
    ```bash
    npm run dev
    ```
    打开浏览器访问 `http://localhost:5173`。

4.  **构建生产版本**
    ```bash
    npm run build
    ```
    构建产物位于 `web-app/dist` 目录，可直接部署到 Nginx, Vercel, Netlify 等平台。

## 📂 目录结构

```
web-app/
├── src/
│   ├── App.jsx        # 主应用逻辑 (状态管理, 路由模拟)
│   ├── data.js        # 核心数据 (题库, 画像定义, 算法)
│   ├── main.jsx       # 入口文件
│   └── index.css      # 全局样式 (Tailwind directives)
├── dist/              # 构建后的静态文件 (Production Ready)
└── tailwind.config.js # 样式配置
```

## 📝 定制指南

*   **修改题目**: 编辑 `src/data.js` 中的 `QUESTION_POOL` 对象。
*   **调整画像**: 编辑 `src/data.js` 中的 `ARCHETYPES` 对象。
*   **调整算法**: 修改 `src/data.js` 中的 `calculateResult` 函数。

## 📄 License

MIT License
