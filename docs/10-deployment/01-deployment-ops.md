# 第十章：AI应用部署和运维 - 构建生产级AI应用运维体系

> 专为前端开发者设计的AI应用部署运维指南

## 🎯 本章学习目标

- 掌握AI应用的容器化部署技术（Docker）
- 学会在主流云平台部署AI应用（Vercel、Railway、AWS）
- 理解AI应用的监控、日志和性能优化策略
- 构建完整的CI/CD部署流水线

## 📦 AI应用容器化部署

### 为什么需要容器化？

容器化是现代应用部署的标准实践，对于AI应用尤其重要：

- **环境一致性**：解决"在我机器上能跑"的问题
- **依赖隔离**：Python包、系统库版本冲突
- **扩展性**：轻松进行水平扩展
- **部署简化**：一次打包，到处运行

### Docker化AI应用

#### 1. 后端API容器化

```dockerfile
# backend/Dockerfile
FROM python:3.11-slim

# 设置工作目录
WORKDIR /app

# 安装系统依赖
RUN apt-get update && apt-get install -y \
    gcc \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# 复制依赖文件
COPY requirements.txt .

# 安装Python依赖
RUN pip install --no-cache-dir -r requirements.txt

# 复制应用代码
COPY . .

# 暴露端口
EXPOSE 8000

# 启动命令
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### 2. 前端应用容器化

```dockerfile
# frontend/Dockerfile
FROM node:18-alpine as builder

WORKDIR /app

# 复制依赖文件
COPY package*.json ./

# 安装依赖
RUN npm ci --only=production

# 复制源代码
COPY . .

# 构建应用
RUN npm run build

# 生产环境镜像
FROM nginx:alpine

# 复制构建产物到nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制nginx配置
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### 3. Docker Compose 编排

```yaml
# docker-compose.yml
version: '3.8'

services:
  # 后端API服务
  api:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
      - OPENAI_BASE_URL=${OPENAI_BASE_URL}
      - ENVIRONMENT=production
    volumes:
      - ./data:/app/data
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  # 前端应用服务
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - api
    restart: unless-stopped

  # Redis缓存服务
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    restart: unless-stopped

  # 向量数据库
  chromadb:
    image: chromadb/chroma:latest
    ports:
      - "8001:8000"
    volumes:
      - chroma_data:/chroma/chroma
    restart: unless-stopped

volumes:
  redis_data:
  chroma_data:
```

### 生产级Docker配置

#### 多阶段构建优化

```dockerfile
# 优化的Python后端Dockerfile
FROM python:3.11-slim as base

# 设置Python环境变量
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

# 依赖安装阶段
FROM base as deps

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 应用构建阶段
FROM base as app

# 复制安装的依赖
COPY --from=deps /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY --from=deps /usr/local/bin /usr/local/bin

# 创建非root用户
RUN useradd --create-home --shell /bin/bash app
USER app

# 复制应用代码
COPY --chown=app:app . .

# 健康检查
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8000/health || exit 1

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]
```

## ☁️ 云平台部署策略

### 1. Vercel部署（前端应用）

Vercel是前端应用部署的首选平台，特别适合Next.js应用：

#### 配置文件设置

```json
// vercel.json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "https://your-backend-api.com/api/$1"
    }
  ],
  "env": {
    "NEXT_PUBLIC_API_URL": "https://your-backend-api.com"
  },
  "functions": {
    "pages/api/**/*.js": {
      "maxDuration": 30
    }
  }
}
```

#### 环境变量配置

```bash
# .env.production
NEXT_PUBLIC_API_URL=https://your-backend-api.com
NEXT_PUBLIC_ENVIRONMENT=production
NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn
```

#### 部署脚本

```typescript
// scripts/deploy-vercel.ts
import { execSync } from 'child_process'

const deployToVercel = async () => {
  try {
    console.log('🚀 开始部署到Vercel...')
    
    // 构建应用
    execSync('npm run build', { stdio: 'inherit' })
    
    // 部署到Vercel
    execSync('vercel --prod', { stdio: 'inherit' })
    
    console.log('✅ 部署成功！')
  } catch (error) {
    console.error('❌ 部署失败:', error)
    process.exit(1)
  }
}

deployToVercel()
```

### 2. Railway部署（全栈应用）

Railway支持容器化应用的快速部署：

#### Railway配置

```toml
# railway.toml
[build]
builder = "dockerfile"
dockerfilePath = "Dockerfile"

[deploy]
restartPolicyType = "always"
startCommand = "uvicorn main:app --host 0.0.0.0 --port $PORT"

[[services]]
name = "ai-backend"

[services.variables]
PORT = "8000"
PYTHONPATH = "/app"

[[services]]
name = "ai-frontend"
source = "./frontend"

[services.build]
builder = "nixpacks"
```

#### 自动部署配置

```yaml
# .github/workflows/deploy-railway.yml
name: Deploy to Railway

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Install Railway CLI
        run: npm install -g @railway/cli
        
      - name: Deploy to Railway
        run: railway up --service backend
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

### 3. AWS部署（企业级方案）

#### ECS部署配置

```json
// aws-task-definition.json
{
  "family": "ai-app-task",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "executionRoleArn": "arn:aws:iam::account:role/ecsTaskExecutionRole",
  "containerDefinitions": [
    {
      "name": "ai-backend",
      "image": "your-account.dkr.ecr.region.amazonaws.com/ai-backend:latest",
      "portMappings": [
        {
          "containerPort": 8000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        {
          "name": "OPENAI_API_KEY",
          "valueFrom": "arn:aws:ssm:region:account:parameter/ai-app/openai-api-key"
        }
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/ai-app",
          "awslogs-region": "us-west-2",
          "awslogs-stream-prefix": "backend"
        }
      }
    }
  ]
}
```

#### Terraform基础设施

```hcl
# infrastructure/main.tf
resource "aws_ecs_cluster" "ai_cluster" {
  name = "ai-app-cluster"
  
  setting {
    name  = "containerInsights"
    value = "enabled"
  }
}

resource "aws_ecs_service" "ai_service" {
  name            = "ai-backend-service"
  cluster         = aws_ecs_cluster.ai_cluster.id
  task_definition = aws_ecs_task_definition.ai_task.arn
  desired_count   = 2
  
  network_configuration {
    subnets         = var.subnet_ids
    security_groups = [aws_security_group.ai_sg.id]
    assign_public_ip = true
  }
  
  load_balancer {
    target_group_arn = aws_lb_target_group.ai_tg.arn
    container_name   = "ai-backend"
    container_port   = 8000
  }
}
```

## 📊 监控和日志管理

### 应用监控策略

#### 1. 健康检查端点

```python
# backend/monitoring.py
from fastapi import APIRouter, HTTPException
from datetime import datetime
import psutil
import time

router = APIRouter()

@router.get("/health")
async def health_check():
    """全面的健康检查端点"""
    try:
        # 检查AI服务连接
        ai_status = await check_ai_service()
        
        # 检查数据库连接
        db_status = await check_database()
        
        # 系统资源检查
        cpu_usage = psutil.cpu_percent()
        memory_usage = psutil.virtual_memory().percent
        
        health_data = {
            "status": "healthy",
            "timestamp": datetime.utcnow().isoformat(),
            "services": {
                "ai_service": ai_status,
                "database": db_status
            },
            "system": {
                "cpu_usage": f"{cpu_usage}%",
                "memory_usage": f"{memory_usage}%",
                "uptime_seconds": time.time() - start_time
            },
            "version": "1.0.0"
        }
        
        # 如果任何服务不健康，返回503
        if not all([ai_status["healthy"], db_status["healthy"]]):
            raise HTTPException(status_code=503, detail=health_data)
            
        return health_data
        
    except Exception as e:
        raise HTTPException(
            status_code=503, 
            detail={
                "status": "unhealthy",
                "error": str(e),
                "timestamp": datetime.utcnow().isoformat()
            }
        )

async def check_ai_service():
    """检查AI服务连接"""
    try:
        # 发送测试请求到AI服务
        response = await openai_client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": "test"}],
            max_tokens=1
        )
        return {"healthy": True, "response_time_ms": 100}
    except Exception as e:
        return {"healthy": False, "error": str(e)}

async def check_database():
    """检查数据库连接"""
    try:
        # 数据库连接测试
        # 这里可以是Redis、PostgreSQL等
        return {"healthy": True, "response_time_ms": 50}
    except Exception as e:
        return {"healthy": False, "error": str(e)}
```

#### 2. 指标收集和监控

```python
# backend/metrics.py
from prometheus_client import Counter, Histogram, Gauge, generate_latest
import time
from functools import wraps

# 定义指标
REQUEST_COUNT = Counter('api_requests_total', 'Total API requests', ['method', 'endpoint'])
REQUEST_DURATION = Histogram('api_request_duration_seconds', 'Request duration')
AI_REQUESTS = Counter('ai_requests_total', 'Total AI requests', ['model', 'status'])
ACTIVE_CONNECTIONS = Gauge('active_connections', 'Active WebSocket connections')

def metrics_middleware(func):
    """监控装饰器"""
    @wraps(func)
    async def wrapper(*args, **kwargs):
        start_time = time.time()
        
        try:
            result = await func(*args, **kwargs)
            REQUEST_COUNT.labels(method='POST', endpoint=func.__name__).inc()
            return result
        except Exception as e:
            REQUEST_COUNT.labels(method='POST', endpoint=f"{func.__name__}_error").inc()
            raise
        finally:
            REQUEST_DURATION.observe(time.time() - start_time)
    
    return wrapper

@router.get("/metrics")
async def get_metrics():
    """Prometheus指标端点"""
    return Response(generate_latest(), media_type="text/plain")
```

#### 3. 日志管理策略

```python
# backend/logging_config.py
import logging
import sys
from pythonjsonlogger import jsonlogger

def setup_logging(log_level: str = "INFO"):
    """配置结构化日志"""
    
    # 创建JSON格式的日志格式器
    json_formatter = jsonlogger.JsonFormatter(
        fmt="%(asctime)s %(name)s %(levelname)s %(message)s"
    )
    
    # 控制台处理器
    console_handler = logging.StreamHandler(sys.stdout)
    console_handler.setFormatter(json_formatter)
    
    # 根日志配置
    root_logger = logging.getLogger()
    root_logger.setLevel(log_level)
    root_logger.addHandler(console_handler)
    
    # 禁用过于详细的第三方日志
    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)
    logging.getLogger("httpx").setLevel(logging.WARNING)

class AILogger:
    """AI应用专用日志类"""
    
    def __init__(self, name: str):
        self.logger = logging.getLogger(name)
    
    def log_ai_request(self, model: str, prompt: str, response: str, duration: float):
        """记录AI请求日志"""
        self.logger.info("AI请求完成", extra={
            "event_type": "ai_request",
            "model": model,
            "prompt_length": len(prompt),
            "response_length": len(response),
            "duration_seconds": duration,
            "timestamp": time.time()
        })
    
    def log_error(self, error: Exception, context: dict):
        """记录错误日志"""
        self.logger.error("应用错误", extra={
            "event_type": "error",
            "error_type": type(error).__name__,
            "error_message": str(error),
            "context": context,
            "timestamp": time.time()
        })
```

### 前端监控和错误追踪

#### 1. Sentry错误追踪

```typescript
// frontend/src/lib/monitoring.ts
import * as Sentry from '@sentry/react'
import { BrowserTracing } from '@sentry/tracing'

export const initMonitoring = () => {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    integrations: [
      new BrowserTracing(),
    ],
    tracesSampleRate: 0.1,
    environment: process.env.NODE_ENV,
    beforeSend(event) {
      // 过滤敏感信息
      if (event.request?.headers) {
        delete event.request.headers['Authorization']
      }
      return event
    }
  })
}

export const trackAIInteraction = (action: string, properties: Record<string, any>) => {
  Sentry.addBreadcrumb({
    message: `AI Interaction: ${action}`,
    data: properties,
    level: 'info'
  })
}
```

#### 2. 性能监控

```typescript
// frontend/src/hooks/usePerformanceMonitoring.ts
import { useEffect } from 'react'

export const usePerformanceMonitoring = () => {
  useEffect(() => {
    // 监控页面加载性能
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
          const navEntry = entry as PerformanceNavigationTiming
          
          // 发送性能数据到监控服务
          sendPerformanceData({
            type: 'page_load',
            domContentLoaded: navEntry.domContentLoadedEventEnd - navEntry.domContentLoadedEventStart,
            loadComplete: navEntry.loadEventEnd - navEntry.loadEventStart,
            firstPaint: navEntry.responseEnd - navEntry.requestStart
          })
        }
      }
    })
    
    observer.observe({ entryTypes: ['navigation', 'paint'] })
    
    return () => observer.disconnect()
  }, [])
}

const sendPerformanceData = (data: Record<string, any>) => {
  fetch('/api/metrics/performance', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).catch(console.error)
}
```

## 🚀 CI/CD部署流水线

### GitHub Actions自动化部署

```yaml
# .github/workflows/deploy.yml
name: Deploy AI Application

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: ${{ github.repository }}

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Set up Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.11'
          
      - name: Install dependencies
        run: |
          cd backend
          pip install -r requirements.txt
          pip install pytest pytest-cov
          
      - name: Run tests
        run: |
          cd backend
          pytest tests/ --cov=. --cov-report=xml
          
      - name: Upload coverage
        uses: codecov/codecov-action@v3

  build-and-deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Log in to Container Registry
        uses: docker/login-action@v2
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
          
      - name: Build and push Docker images
        run: |
          # 构建后端镜像
          docker build -t ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}/backend:latest ./backend
          docker push ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}/backend:latest
          
          # 构建前端镜像
          docker build -t ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}/frontend:latest ./frontend
          docker push ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}/frontend:latest
          
      - name: Deploy to production
        run: |
          # 使用ssh部署到生产服务器
          echo "${{ secrets.DEPLOY_SSH_KEY }}" > deploy_key
          chmod 600 deploy_key
          
          ssh -i deploy_key -o StrictHostKeyChecking=no ${{ secrets.DEPLOY_USER }}@${{ secrets.DEPLOY_HOST }} << 'EOF'
            cd /opt/ai-app
            docker-compose pull
            docker-compose up -d
            docker system prune -f
          EOF
```

## 🛡️ 生产环境最佳实践

### 安全配置清单

```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  api:
    image: ai-backend:latest
    ports:
      - "127.0.0.1:8000:8000"  # 只绑定本地接口
    environment:
      - ENVIRONMENT=production
      - DEBUG=false
    secrets:
      - openai_api_key
      - database_url
    deploy:
      resources:
        limits:
          cpus: '1.0'
          memory: 1G
        reservations:
          cpus: '0.5'
          memory: 512M
    restart: always
    
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - api
    restart: always

secrets:
  openai_api_key:
    external: true
  database_url:
    external: true
```

### 性能优化策略

```python
# backend/optimization.py
from functools import lru_cache
import asyncio
from typing import List

class AIRequestOptimizer:
    """AI请求优化器"""
    
    def __init__(self):
        self.request_pool = asyncio.Semaphore(10)  # 限制并发
        self.cache = {}
    
    @lru_cache(maxsize=128)
    async def cached_ai_request(self, prompt: str, model: str):
        """带缓存的AI请求"""
        cache_key = f"{model}:{hash(prompt)}"
        
        if cache_key in self.cache:
            return self.cache[cache_key]
        
        async with self.request_pool:
            result = await self._make_ai_request(prompt, model)
            self.cache[cache_key] = result
            return result
    
    async def batch_ai_requests(self, prompts: List[str], model: str):
        """批量AI请求"""
        tasks = [
            self.cached_ai_request(prompt, model) 
            for prompt in prompts
        ]
        return await asyncio.gather(*tasks)
```

---

🎯 **第十章学习重点**：掌握AI应用的完整部署运维体系，包括容器化、云平台部署、监控日志和CI/CD流水线，构建生产级AI应用的运维能力。

## 🚀 下一步学习

- **第11章**: [综合实战项目](../11-project/01-smart-doc-assistant.md)
- **实战练习**: 部署你的AI应用到云平台
- **进阶阅读**: Kubernetes部署、微服务架构、边缘计算部署

---

**让AI应用稳定高效地服务用户！** 🌟