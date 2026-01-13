# 研发文档 (Development Guide)

本文档旨在帮助开发者理解 **RL Personality Test** 的技术架构、核心逻辑与维护方式。

## 1. 项目架构

本项目采用 **单页应用 (SPA)** 架构，无后端服务，所有逻辑在客户端浏览器执行。

### 1.1 目录结构
```bash
/Users/winifred.ch/Desktop/AI_personality_test/
├── web-app/                  # 前端工程根目录
│   ├── src/
│   │   ├── App.jsx           # 【核心】UI 编排与状态管理
│   │   ├── data.js           # 【核心】数据模型与算法逻辑
│   │   ├── main.jsx          # React 入口
│   │   └── index.css         # Tailwind 引入
│   ├── dist/                 # 构建产出 (HTML/CSS/JS)
│   ├── index.html            # HTML 模板
│   ├── vite.config.js        # Vite 配置
│   └── tailwind.config.js    # Tailwind 配置
└── RL_Personality_Test_PRD.md # 需求文档
```

## 2. 核心逻辑详解

### 2.1 状态管理 (`App.jsx`)
应用使用 React 的 `useState` 管理一个简单的状态机：

*   **`stage`**: 控制当前页面流转。
    *   `'quiz'`: 答题阶段，循环展示卡片。
    *   `'name_input'`: 答题结束，输入用户昵称。
    *   `'results'`: 最终结果展示页。
*   **`activeQuestions`**: 数组。在组件挂载 (`useEffect`) 时，调用 `getSampledQuestions()` 生成本轮的 9 道题。
*   **`answers`**: 对象 `{ [questionId]: score }`。记录用户对每道题的得分 (0 或 1)。

### 2.2 抽题算法 (`data.js`)
函数：`getSampledQuestions()`
1.  **池化管理**: 题库 (`QUESTION_POOL`) 按维度 (E, A, G) 分类。
2.  **随机采样**: 遍历每个维度，先对该维度下的题目数组进行 **Fisher-Yates Shuffle** 洗牌，然后截取前 3 个。
3.  **全局打乱**: 将选出的 9 道题 (3x3) 再次混合，避免出现“连续 3 道都是测 Epsilon”的情况，提升体验。

### 2.3 计分与画像匹配 (`data.js`)
函数：`calculateResult(answers, questions)`

1.  **原始计分**: 遍历用户的 `answers`，按维度累加分数。
    *   `Score_E`: 0~3
    *   `Score_A`: 0~3
    *   `Score_G`: 0~3
2.  **向量匹配**:
    *   用户向量 `User_Vector = [E, A, G]`
    *   预设画像 `Archetype_Vector` (如 `[1, 1, 0]`)
    *   **欧氏距离 (Euclidean Distance)**: 计算用户向量与 6 个预设画像向量的距离。
    *   距离最小者即为匹配结果。
3.  **兜底逻辑**: 如果距离相同，默认取第一个匹配项（由于维度较少，这种情况存在但可接受）。

## 3. UI/UX 实现细节

### 3.1 动画系统
使用 `framer-motion` 实现。
*   **`AnimatePresence`**: 包裹在问题卡片外层，实现“旧卡片飞出、新卡片飞入”的无缝衔接。
*   **转场参数**: `exit={{ x: -300, opacity: 0 }}` 模拟向左丢弃卡片的效果。

### 3.2 雷达图优化
使用 `recharts`。
*   **基准分修正**: 为了防止得分为 0 时雷达图缩成一个点（视觉上不可见），我们在传给图表的数据中统一 **+1**。
    *   `Display_Value = Actual_Score + 1`
    *   坐标轴域 `domain` 设置为 `[0, 4]`。
*   **专业术语**: 轴标签映射为 `探索率 (Epsilon)`, `学习率 (Alpha)`, `折扣因子 (Gamma)`。

## 4. 维护与扩展

### 4.1 如何添加新题目？
1.  打开 `src/data.js`。
2.  找到 `QUESTION_POOL` 对象。
3.  在对应维度 (E, A, G) 的数组中添加新对象。**注意确保 `id` 全局唯一**。
    ```javascript
    {
        id: "e_new_01",
        dim: "E",
        question: "新题目描述...",
        options: [...]
    }
    ```

### 4.2 如何修改配色？
本项目使用 Tailwind CSS。
*   直接在 `src/index.css` 或组件 className 中修改 Tailwind 类名（如 `bg-blue-500` -> `bg-indigo-600`）。
*   全局主题色可在 `tailwind.config.js` 中扩展。

## 5. 部署流程

本项目为纯静态站点，部署极其简单。

1.  **构建**:
    ```bash
    npm run build
    ```
2.  **产物**: 生成 `dist/` 文件夹。
3.  **发布**:
    *   将 `dist` 文件夹内容上传至服务器 Nginx 的 `html` 目录。
    *   或推送到 GitHub Pages / Vercel。

---
**Document Version**: 1.1
**Last Updated**: 2026-01-13
