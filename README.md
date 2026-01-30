# 1、选择 Ant Design Pro 作为基线模板

**选择 Ant Design Pro 作为基线模板后，面对大量“用不到的示例页面”（如 Dashboard 分析页、表单高级示例、列表详情页等），正确的做法不是简单地“删掉”或“注释路由”，而是采用一套结构化、可维护、符合企业工程规范的清理策略。**

下面我从 **大型金融机构的工程实践角度**，为你提供一套**安全、高效、可审计**的处理方案：

------

## ✅ 目标

> 在 Windows 上初始化一个 **仅保留核心架构、删除所有官方示例页面** 的 Ant Design Pro 项目，作为你后续业务开发的干净基线。

------

## 🛠️ 推荐工具栈（Windows 友好）

| 工具                       | 说明                       |
| -------------------------- | -------------------------- |
| **Node.js 18+**            | 官方 LTS 版本（必须）      |
| **Git for Windows**        | 提供 `bash` 和 `sh` 支持   |
| **VS Code**                | 推荐编辑器，支持终端集成   |
| **PowerShell 或 Git Bash** | 执行脚本（**不要用 CMD**） |

> 💡 建议使用 **Git Bash**（安装 Git for Windows 时自带），它能完美运行 `.sh` 脚本。

------

## 🔧 步骤详解

### 第 1 步：安装必要软件

1. 下载并安装 [Node.js 18+ (LTS)](https://nodejs.org/)

2. 下载并安装 [Git for Windows](https://git-scm.com/download/win)（安装时选择 “Use Git and optional Unix tools from the Command Prompt”）

3. 验证安装：

   ```powershell
   1、node -v  # 应 ≥ v18.x
      （1）nvm list   列出你本地已经安装的所有 Node.js 版本
      （2）nvm use 14.17.0  切换 Node.js 版本
   2、npm -v
       （1）npm install -g npm
       （2）npm install -g pnpm
           后续命令需用 pnpm
           启动：pnpm start
           构建：pnpm run build
           安装新包：pnpm add antd
   3、pnpm -v
   
   4、git --version
   ```

------

### 第 2 步：创建新项目（使用官方脚手架）

```bash
# 使用 Umi 官方脚手架（Ant Design Pro 基于 Umi） 
# npx create-umi 创建的是简化版。要完整版，必须克隆官方仓库！
# git clone https://github.com/ant-design/ant-design-pro.git hpyx-admin-master
npx create-umi@latest hpyx-react-admin

# 交互提示中选择：
# ? Select boilerplate type: ant-design-pro
# ? Do you want to use TypeScript? Yes
# ? What functionality do you want to enable? 全选（或按需）
```

> ⏱️ 等待依赖安装完成（可能需要几分钟） - 详细步骤如下：



✅ **备注：Ant Design Pro 从 v5 升级到 v6（基于 `@umijs/max`）后的一个重要变化**：**默认模板不再包含完整的登录页和用户系统**，而是提供一个“简化版”的演示骨架



### 第 3 步：进入项目目录

```bash
cd hpyx-react-admin
```

### 第 4 步：验证 & 启动

```bash
# 安装可能因删除文件而缺失的依赖（通常不需要）
npm install

# 启动开发服务器
npm start
```

✅ 如果页面正常打开（通常是登录页或空白首页），说明清理成功！

------

### 第 5 步（可选）：提交到 Git（建立干净基线）

```bash
git init
git add .
git commit -m "feat: initialize clean Ant Design Pro baseline"
```

> 🎯 此时你的仓库就是一个 **无示例、可复用的企业级 React 后台基线**，可作为团队模板。

## 更多参考
`@umijs/max` 模板项目，更多功能参考 [Umi Max 简介](https://umijs.org/docs/max/introduce)
