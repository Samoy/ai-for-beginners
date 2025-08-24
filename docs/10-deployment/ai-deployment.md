# 第十章：AI应用部署运维

> 将AI应用从开发环境部署到生产环境的完整指南

## 🎯 本章学习目标

- 掌握AI应用的容器化部署方法
- 学会云平台部署和运维最佳实践
- 理解AI应用的监控和日志管理
- 能够构建生产级的AI应用部署方案

## 📖 第一部分：部署架构设计

### AI应用部署架构

```
┌─────────────────────────────────────────────────────────┐
│                    CDN/负载均衡                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Cloudflare/AWS CloudFront/Nginx                     │ │
│  └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────┐
│                    前端部署                               │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐        │
│  │ Vercel      │ │ Netlify     │ │ AWS S3      │        │
│  │ (推荐)      │ │ (备选)      │ │ (企业级)    │        │
│  └─────────────┘ └─────────────┘ └─────────────┘        │
└─────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────┐
│                   API网关                                │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Kong/AWS API Gateway/Nginx                          │ │
│  └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────┐
│                   后端服务                               │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐        │
│  │ Railway     │ │ Render      │ │ AWS ECS     │        │
│  │ (推荐)      │ │ (备选)      │ │ (企业级)    │        │
│  └─────────────┘ └─────────────┘ └─────────────┘        │
└─────────────────────────────────────────────────────────┘
                           │
┌─────────────────────────────────────────────────────────┐
│                   数据存储                               │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐        │
│  │ Supabase    │ │ PlanetScale │ │ AWS RDS     │        │
│  │ (PostgreSQL)│ │ (MySQL)     │ │ (企业级)    │        │
│  └─────────────┘ └─────────────┘ └─────────────┘        │
└─────────────────────────────────────────────────────────┘
```

## 🐳 第二部分：容器化部署

### Docker容器化

#### 前端Dockerfile
```dockerfile
# frontend/Dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### 后端Dockerfile
```dockerfile
# backend/Dockerfile
FROM python:3.11-slim

WORKDIR /app

# 安装系统依赖
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# 复制依赖文件
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 复制应用代码
COPY . .

# 创建非root用户
RUN useradd --create-home --shell /bin/bash app
USER app

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### Docker Compose配置
```yaml
# docker-compose.yml
version: '3.8'

services:
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
    environment:
      - REACT_APP_API_URL=http://localhost:8000

  backend:
    build: ./backend
    ports:
      - "8000:8000"
    depends_on:
      - postgres
      - redis
    environment:
      - DATABASE_URL=postgresql://user:password@postgres:5432/aiapp
      - REDIS_URL=redis://redis:6379
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    volumes:
      - ./uploads:/app/uploads

  postgres:
    image: postgres:15
    environment:
      - POSTGRES_DB=aiapp
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - backend

volumes:
  postgres_data:
  redis_data:
```

### Nginx配置
```nginx
# nginx.conf
events {
    worker_connections 1024;
}

http {
    upstream frontend {
        server frontend:80;
    }
    
    upstream backend {
        server backend:8000;
    }
    
    # 前端服务
    server {
        listen 80;
        server_name localhost;
        
        location / {
            proxy_pass http://frontend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
        }
        
        # API路由
        location /api/ {
            proxy_pass http://backend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            
            # 支持流式响应
            proxy_buffering off;
            proxy_cache off;
            proxy_set_header Connection '';
            proxy_http_version 1.1;
            chunked_transfer_encoding off;
        }
    }
}
```

## ☁️ 第三部分：云平台部署

### Vercel前端部署

#### vercel.json配置
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "https://your-backend.railway.app/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "env": {
    "REACT_APP_API_URL": "https://your-backend.railway.app"
  }
}
```

#### 部署脚本
```bash
#!/bin/bash
# deploy-frontend.sh

echo "🚀 开始部署前端..."

# 构建项目
npm run build

# 部署到Vercel
vercel --prod

echo "✅ 前端部署完成"
```

### Railway后端部署

#### railway.json配置
```json
{
  "build": {
    "builder": "DOCKERFILE"
  },
  "deploy": {
    "restartPolicyType": "ON_FAILURE",
    "sleepApplication": false,
    "numReplicas": 1
  }
}
```

#### 环境变量配置
```bash
# Railway环境变量
DATABASE_URL=postgresql://postgres:password@containers-us-west-xxx.railway.app:5432/railway
REDIS_URL=redis://containers-us-west-xxx.railway.app:6379
OPENAI_API_KEY=sk-xxxxxxxxxxxxx
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxx
JWT_SECRET=your-jwt-secret
```

### AWS部署 (企业级)

#### ECS任务定义
```json
{
  "family": "ai-app-backend",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "executionRoleArn": "arn:aws:iam::account:role/ecsTaskExecutionRole",
  "taskRoleArn": "arn:aws:iam::account:role/ecsTaskRole",
  "containerDefinitions": [
    {
      "name": "backend",
      "image": "your-account.dkr.ecr.region.amazonaws.com/ai-app-backend:latest",
      "portMappings": [
        {
          "containerPort": 8000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        {
          "name": "DATABASE_URL",
          "value": "postgresql://user:pass@rds-endpoint:5432/db"
        }
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/ai-app",
          "awslogs-region": "us-west-2",
          "awslogs-stream-prefix": "ecs"
        }
      }
    }
  ]
}
```

## 📊 第四部分：监控和日志

### 应用监控配置

#### Prometheus + Grafana
```python
# monitoring/metrics.py
from prometheus_client import Counter, Histogram, Gauge, generate_latest
import time

# 业务指标
api_requests_total = Counter('api_requests_total', 'Total API requests', ['method', 'endpoint', 'status'])
api_request_duration = Histogram('api_request_duration_seconds', 'API request duration')
ai_token_usage = Counter('ai_tokens_used_total', 'Total AI tokens used', ['model'])
active_users = Gauge('active_users_total', 'Number of active users')

def monitor_request(func):
    """请求监控装饰器"""
    def wrapper(*args, **kwargs):
        start_time = time.time()
        status = 'success'
        
        try:
            result = func(*args, **kwargs)
            return result
        except Exception as e:
            status = 'error'
            raise
        finally:
            duration = time.time() - start_time
            api_requests_total.labels(
                method='POST', 
                endpoint=func.__name__, 
                status=status
            ).inc()
            api_request_duration.observe(duration)
    
    return wrapper

@app.get("/metrics")
async def metrics():
    return Response(generate_latest(), media_type="text/plain")
```

#### Docker监控配置
```yaml
# monitoring/docker-compose.yml
version: '3.8'

services:
  prometheus:
    image: prom/prometheus:latest
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data:/prometheus
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'
      - '--storage.tsdb.path=/prometheus'

  grafana:
    image: grafana/grafana:latest
    ports:
      - "3001:3000"
    volumes:
      - grafana_data:/var/lib/grafana
      - ./grafana/dashboards:/etc/grafana/provisioning/dashboards
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin

volumes:
  prometheus_data:
  grafana_data:
```

### 日志管理

#### 结构化日志
```python
# utils/logger.py
import logging
import json
from datetime import datetime
from typing import Dict, Any

class StructuredLogger:
    def __init__(self, name: str):
        self.logger = logging.getLogger(name)
        self.logger.setLevel(logging.INFO)
        
        handler = logging.StreamHandler()
        formatter = logging.Formatter('%(message)s')
        handler.setFormatter(formatter)
        self.logger.addHandler(handler)
    
    def log(self, level: str, event: str, **kwargs):
        log_entry = {
            'timestamp': datetime.utcnow().isoformat(),
            'level': level,
            'event': event,
            **kwargs
        }
        self.logger.info(json.dumps(log_entry))
    
    def info(self, event: str, **kwargs):
        self.log('INFO', event, **kwargs)
    
    def error(self, event: str, **kwargs):
        self.log('ERROR', event, **kwargs)
    
    def warning(self, event: str, **kwargs):
        self.log('WARNING', event, **kwargs)

# 使用示例
logger = StructuredLogger('ai-app')

@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()
    
    response = await call_next(request)
    
    process_time = time.time() - start_time
    logger.info(
        'api_request',
        method=request.method,
        url=str(request.url),
        status_code=response.status_code,
        process_time=process_time
    )
    
    return response
```

## 🔒 第五部分：安全和性能优化

### SSL/TLS配置

#### Let's Encrypt自动证书
```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - certbot_data:/etc/letsencrypt
      - certbot_www:/var/www/certbot
    depends_on:
      - app

  certbot:
    image: certbot/certbot
    volumes:
      - certbot_data:/etc/letsencrypt
      - certbot_www:/var/www/certbot
    command: certonly --webroot --webroot-path=/var/www/certbot --email your-email@domain.com --agree-tos --no-eff-email -d your-domain.com

volumes:
  certbot_data:
  certbot_www:
```

### 性能优化

#### 缓存策略
```python
# utils/cache.py
import redis
import json
from functools import wraps
from typing import Optional, Any

redis_client = redis.Redis(
    host=os.getenv('REDIS_HOST', 'localhost'),
    port=int(os.getenv('REDIS_PORT', 6379)),
    decode_responses=True
)

def cache_result(key: str, value: Any, expire: int = 3600):
    """缓存结果"""
    redis_client.setex(key, expire, json.dumps(value))

def get_cached_result(key: str) -> Optional[Any]:
    """获取缓存"""
    cached = redis_client.get(key)
    return json.loads(cached) if cached else None

def cache_decorator(expire: int = 3600):
    """缓存装饰器"""
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            cache_key = f"{func.__name__}:{hash(str(args) + str(kwargs))}"
            
            # 检查缓存
            cached_result = get_cached_result(cache_key)
            if cached_result:
                return cached_result
            
            # 执行函数
            result = await func(*args, **kwargs)
            
            # 缓存结果
            cache_result(cache_key, result, expire)
            
            return result
        return wrapper
    return decorator
```

## 🚀 第六部分：自动化部署

### GitHub Actions CI/CD

```yaml
# .github/workflows/deploy.yml
name: Deploy AI Application

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Setup Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.11'
          
      - name: Install dependencies
        run: |
          cd frontend && npm ci
          cd ../backend && pip install -r requirements.txt
          
      - name: Run tests
        run: |
          cd frontend && npm test
          cd ../backend && pytest

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway login --token ${{ secrets.RAILWAY_TOKEN }}
          railway up --service backend
```

### 健康检查

```python
# health_check.py
from fastapi import FastAPI, HTTPException
import asyncio
import aioredis
import asyncpg

app = FastAPI()

@app.get("/health")
async def health_check():
    """综合健康检查"""
    checks = {}
    
    # 数据库检查
    try:
        conn = await asyncpg.connect(os.getenv('DATABASE_URL'))
        await conn.fetchval('SELECT 1')
        await conn.close()
        checks['database'] = 'healthy'
    except Exception as e:
        checks['database'] = f'unhealthy: {str(e)}'
    
    # Redis检查
    try:
        redis = aioredis.from_url(os.getenv('REDIS_URL'))
        await redis.ping()
        await redis.close()
        checks['redis'] = 'healthy'
    except Exception as e:
        checks['redis'] = f'unhealthy: {str(e)}'
    
    # AI服务检查
    try:
        # 简单的AI调用测试
        response = await openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": "test"}],
            max_tokens=1
        )
        checks['ai_service'] = 'healthy'
    except Exception as e:
        checks['ai_service'] = f'unhealthy: {str(e)}'
    
    # 检查整体状态
    all_healthy = all('healthy' in status for status in checks.values())
    
    if not all_healthy:
        raise HTTPException(status_code=503, detail=checks)
    
    return {"status": "healthy", "checks": checks}

@app.get("/ready")
async def readiness_check():
    """就绪检查"""
    return {"status": "ready"}

@app.get("/live")
async def liveness_check():
    """存活检查"""
    return {"status": "alive"}
```

## 📚 延伸阅读

### 部署平台文档
- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app/)
- [AWS ECS Guide](https://docs.aws.amazon.com/ecs/)

### 监控和日志
- [Prometheus Documentation](https://prometheus.io/docs/)
- [Grafana Documentation](https://grafana.com/docs/)
- [ELK Stack Guide](https://www.elastic.co/guide/)

## 🎯 本章小结

通过本章学习，您应该掌握：

1. **部署架构**: 完整的AI应用部署架构设计
2. **容器化**: Docker和Docker Compose的使用
3. **云平台**: 主流云平台的部署方法
4. **监控运维**: 监控、日志、健康检查的实现
5. **自动化**: CI/CD流水线的搭建

**恭喜**: 您已经完成了从AI基础到生产部署的完整学习路径！现在可以开始构建自己的AI应用项目了。

## 💡 思考练习

1. 如何设计一个既能应对突发流量又能控制成本的AI应用部署方案？
2. 在多云环境下如何确保AI应用的一致性和数据安全？
3. 如何构建一个自动化的AI应用故障恢复和回滚机制？

---

**关键要点**: 
- 生产环境的AI应用需要考虑安全性、可靠性、可扩展性
- 监控和日志是运维的基础，不可忽视
- 自动化部署能大大提高开发效率和代码质量