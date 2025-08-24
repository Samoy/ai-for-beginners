# Prompt Engineering基础

> 掌握与AI模型有效交互的艺术

## 🎯 什么是Prompt Engineering

Prompt Engineering是设计和优化输入提示词的技术，旨在引导AI模型生成更准确、有用的回答。

### 前端开发者的理解角度

```javascript
// 类似于函数调用的参数设计
function apiCall(params) {
  // 参数的质量决定返回结果的质量
  return processRequest(params)
}

// Prompt就像是AI函数的"参数"
function aiCall(prompt) {
  // Prompt的质量决定AI回答的质量
  return aiModel.generate(prompt)
}
```

## 🏗️ Prompt的基本结构

### 1. 基础模板

```
[角色设定] + [任务描述] + [输入内容] + [输出格式] + [约束条件]
```

### 2. 实际示例

```javascript
const promptTemplate = `
你是一个专业的前端开发专家，具有10年React开发经验。

任务：帮我分析下面的React代码，找出性能问题并提供优化建议。

代码：
\`\`\`jsx
${userCode}
\`\`\`

请按以下格式回答：
1. 发现的问题（列举3-5个主要问题）
2. 优化建议（每个问题对应的解决方案）
3. 优化后的代码示例

约束：
- 专注于性能优化
- 提供可执行的代码
- 解释每个优化点的原理
`
```

## 🎨 Prompt设计技巧

### 1. 角色设定 (Role Playing)

**原理**: 给AI设定专业身份，让回答更专业和聚焦。

```javascript
// ❌ 模糊的角色
const badPrompt = "帮我写React代码"

// ✅ 明确的角色设定
const goodPrompt = `
你是一个资深的React架构师，专门负责大型前端项目的技术决策。
你的特长是：
- 性能优化和架构设计
- 代码规范和最佳实践
- 团队协作和代码审查

现在请帮我设计一个高性能的React组件...
`
```

### 2. 上下文注入 (Context Injection)

**原理**: 提供足够的背景信息，让AI理解具体场景。

```javascript
const contextualPrompt = `
项目背景：
- 电商网站的商品列表页
- 需要展示1000+商品
- 用户主要在移动端浏览
- 加载时间要求 < 2秒

当前问题：
- 页面滚动卡顿
- 图片加载缓慢
- 内存使用过高

请基于以上背景，提供React组件优化方案。
`
```

### 3. 示例引导 (Few-shot Learning)

**原理**: 通过示例教AI理解期望的输出格式。

```javascript
const fewShotPrompt = `
我需要你将用户需求转换为React组件Props类型定义。

示例1：
需求：一个用户卡片，显示头像、姓名、邮箱
输出：
\`\`\`typescript
interface UserCardProps {
  avatar: string
  name: string
  email: string
}
\`\`\`

示例2：
需求：一个商品列表，支持搜索和排序
输出：
\`\`\`typescript
interface ProductListProps {
  products: Product[]
  onSearch: (query: string) => void
  onSort: (field: keyof Product, order: 'asc' | 'desc') => void
  loading?: boolean
}
\`\`\`

现在请处理：
需求：${userRequirement}
输出：
`
```

### 4. 思维链 (Chain of Thought)

**原理**: 引导AI展示推理过程，提高复杂问题的解决质量。

```javascript
const chainOfThoughtPrompt = `
我有一个React性能问题需要分析。请按以下步骤思考：

1. 首先，分析代码结构，识别可能的性能瓶颈
2. 然后，评估每个瓶颈的影响程度
3. 接下来，为每个问题设计具体的解决方案
4. 最后，提供优化后的完整代码

代码：
${problemCode}

请逐步分析：
`
```

## 📊 不同场景的Prompt模式

### 1. 代码生成

```javascript
const codeGenerationPrompt = `
作为React专家，请生成一个${componentName}组件。

要求：
- 使用TypeScript
- 遵循React Hooks最佳实践
- 包含错误处理
- 添加详细的JSDoc注释
- 使用Tailwind CSS样式

功能需求：
${requirements}

请提供：
1. 完整的组件代码
2. 使用示例
3. 测试用例建议
`
```

### 2. 代码审查

```javascript
const codeReviewPrompt = `
请以资深前端架构师的角度审查这段React代码：

审查重点：
1. 代码质量和可维护性
2. 性能问题
3. 安全性考虑
4. 最佳实践遵循
5. 类型安全

代码：
\`\`\`jsx
${codeToReview}
\`\`\`

请按以下格式提供反馈：
## 总体评分 (1-10): 
## 主要问题:
## 优化建议:
## 重构建议:
`
```

### 3. 问题调试

```javascript
const debuggingPrompt = `
我遇到了一个React应用的bug，需要你帮忙诊断。

环境信息：
- React版本：${reactVersion}
- 浏览器：${browser}
- 设备：${device}

错误描述：
${errorDescription}

错误堆栈：
\`\`\`
${errorStack}
\`\`\`

相关代码：
\`\`\`jsx
${relevantCode}
\`\`\`

请提供：
1. 可能的原因分析
2. 调试步骤
3. 修复方案
4. 预防措施
`
```

### 4. 架构设计

```javascript
const architecturePrompt = `
我需要设计一个React应用的架构，请提供专业建议。

项目规模：
- 团队规模：${teamSize}人
- 预期功能模块：${moduleCount}个
- 用户量级：${userScale}
- 开发周期：${timeline}

技术要求：
- 高性能和可扩展性
- 良好的开发体验
- 易于测试和维护

请提供：
1. 整体架构图
2. 技术栈选择
3. 目录结构设计
4. 开发规范建议
5. 部署策略
`
```

## 🔧 Prompt优化技巧

### 1. 渐进式优化

```javascript
// 第一版：基础版本
let prompt = "帮我写一个React组件"

// 第二版：添加具体要求
prompt = "帮我写一个用户卡片React组件，包含头像、姓名、邮箱"

// 第三版：添加技术要求
prompt = `
写一个用户卡片React组件：
- 使用TypeScript
- 包含头像、姓名、邮箱
- 响应式设计
`

// 第四版：添加完整上下文
prompt = `
作为React专家，请帮我写一个用户卡片组件。

需求：
- 显示用户头像、姓名、邮箱
- 支持点击事件
- 响应式设计
- TypeScript类型安全

技术要求：
- React 18 + Hooks
- Tailwind CSS样式
- 无障碍访问支持

请提供完整代码和使用示例。
`
```

### 2. A/B测试不同Prompt

```javascript
const testPrompts = async () => {
  const prompts = [
    "优化这个React组件的性能",
    "作为性能专家，请优化这个React组件",
    "请分析并优化这个React组件的性能问题，提供具体的解决方案"
  ]
  
  const results = await Promise.all(
    prompts.map(prompt => callAI(prompt + codeContext))
  )
  
  // 比较结果质量
  return evaluateResponses(results)
}
```

### 3. 动态Prompt构建

```javascript
class PromptBuilder {
  constructor() {
    this.parts = []
  }
  
  setRole(role) {
    this.parts.push(`你是一个${role}。`)
    return this
  }
  
  addContext(context) {
    this.parts.push(`背景：${context}`)
    return this
  }
  
  setTask(task) {
    this.parts.push(`任务：${task}`)
    return this
  }
  
  addConstraints(constraints) {
    this.parts.push(`要求：\n${constraints.map(c => `- ${c}`).join('\n')}`)
    return this
  }
  
  setFormat(format) {
    this.parts.push(`输出格式：${format}`)
    return this
  }
  
  build() {
    return this.parts.join('\n\n')
  }
}

// 使用示例
const prompt = new PromptBuilder()
  .setRole("资深React开发工程师")
  .addContext("正在开发一个电商网站")
  .setTask("优化商品列表组件的性能")
  .addConstraints([
    "使用React 18特性",
    "考虑移动端性能",
    "保持代码可读性"
  ])
  .setFormat("分步骤说明，包含代码示例")
  .build()
```

## 📈 高级Prompt技巧

### 1. 自我反思提示

```javascript
const selfReflectionPrompt = `
请为这个React组件提供优化建议：

${component}

在给出建议之前，请先自问：
1. 这个组件的主要职责是什么？
2. 当前实现有哪些潜在问题？
3. 优化后能带来哪些具体好处？
4. 是否有更好的设计模式可以使用？

基于以上思考，提供你的优化方案。
`
```

### 2. 多角度分析

```javascript
const multiPerspectivePrompt = `
请从以下三个角度分析这个React代码：

1. 【开发者角度】：代码的可读性、可维护性
2. 【用户角度】：性能、用户体验
3. 【项目经理角度】：开发效率、维护成本

代码：
${code}

请为每个角度提供具体的分析和建议。
`
```

### 3. 约束创新

```javascript
const constrainedCreativityPrompt = `
设计一个React组件，但有以下限制：
- 不能使用useState（使用useReducer）
- 不能使用useEffect（使用useSyncExternalStore）
- 组件大小不能超过100行
- 必须支持TypeScript严格模式

在这些约束下，设计一个${componentType}组件。
解释你的设计决策和权衡考虑。
`
```

## 🛠️ Prompt模板库

### 代码相关模板

```javascript
const templates = {
  // 代码生成
  codeGeneration: `
作为${expertise}专家，请生成${componentType}。

需求：${requirements}
技术栈：${techStack}
约束条件：${constraints}

请提供：
1. 完整代码实现
2. 类型定义
3. 使用示例
4. 测试建议
  `,
  
  // 性能优化
  performanceOptimization: `
请优化这个React组件的性能：

当前代码：
\`\`\`jsx
${currentCode}
\`\`\`

性能要求：
${performanceRequirements}

请提供：
1. 性能问题分析
2. 优化策略
3. 优化后的代码
4. 性能测试建议
  `,
  
  // 代码审查
  codeReview: `
请审查这段代码：

\`\`\`${language}
${code}
\`\`\`

审查标准：
${reviewCriteria}

请提供：
## 评分 (1-10)：
## 主要问题：
## 改进建议：
## 最佳实践：
  `
}
```

## 🎯 实战练习

### 练习1：组件设计Prompt

尝试设计一个完整的Prompt来生成一个搜索组件：

```javascript
// 你的任务：完善这个Prompt
const searchComponentPrompt = `
// TODO: 添加角色设定
// TODO: 添加需求描述
// TODO: 添加技术要求
// TODO: 添加输出格式
`
```

### 练习2：调试助手Prompt

设计一个帮助调试React Hook错误的Prompt：

```javascript
const debugPrompt = `
// TODO: 设计一个专门调试Hook问题的Prompt
`
```

## 📚 延伸阅读

### 官方资源
- [OpenAI Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)
- [Anthropic Prompt Engineering](https://docs.anthropic.com/claude/docs/prompt-engineering)

### 社区资源
- [Awesome Prompt Engineering](https://github.com/promptslab/Awesome-Prompt-Engineering)
- [LangChain Prompt Templates](https://docs.langchain.com/docs/components/prompts/)

### 工具推荐
- [PromptPerfect](https://promptperfect.jinaai.cn/) - Prompt优化工具
- [ChatGPT Prompt Generator](https://huggingface.co/spaces/merve/ChatGPT-prompt-generator)

## 🎯 下一步

掌握了Prompt Engineering基础后，建议学习 [LLM API调用实战](./04-llm-api-practice.md)，将理论知识应用到实际开发中。

---

**记住**: 好的Prompt就像好的API设计一样，需要清晰、具体、可预测。花时间优化Prompt往往比调整代码更有效。