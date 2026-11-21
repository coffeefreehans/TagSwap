# TagSwap AI 服务器部署实操手册

本手册指导您将 **TagSwap AI（自动识别领标、原位改码与无痕换标系统）** 部署到您自己的公网服务器上，脱机私有化运行。

---

## 一、 服务器选型与购买建议

根据您的目标用户群体选择服务器地域：

| 业务场景 | 推荐云厂商 | 推荐机型配置 | 参考月费 | 优势 |
| :--- | :--- | :--- | :--- | :--- |
| **做跨境出海** (Shopify, Poshmark, Mercari, eBay) | **Hetzner (德国/芬兰)** 或 **DigitalOcean (美西)** | 8核 CPU / 16GB 内存 / 80GB SSD | 约 $15 ~ $20/月 | 海外访问毫秒级，无国内备案要求 |
| **做国内电商** (淘宝, 拼多多, 抖音) | **阿里云** 或 **腾讯云** 轻量应用服务器 / ECS | 8核 CPU / 16GB 内存 / 100GB SSD | 约 ¥200 ~ ¥300/月 | 国内访问极快，低延迟 |
| **高并发大模型** (几百卖家同时批量改标) | **AutoDL** 或 **RunPod** (GPU 算力机) | RTX 4090 (24GB 显存) / 16核 32G | 约 ¥1.8/小时 或 $0.3/小时 | 极端峰值并发毫秒出图 |

*操作系统推荐：**Ubuntu 22.04 LTS x86_64**（最兼容稳定）。*

---

## 二、 方式 A：Docker 一键部署（最推荐，5分钟上线）

项目已内置完整的容器化环境，已打包 **Node.js 20 前端 + Python 3.10 AI 引擎 + OpenCV 图像处理库**。

### 1. 将项目上传至服务器
在本地终端或使用 Git 将项目推送到服务器：
```bash
# 在服务器目标目录中 clone
git clone <你的Git仓库地址> /www/wwwroot/tagswap
cd /www/wwwroot/tagswap
```

### 2. 赋予执行权限并一键运行
```bash
chmod +x deploy.sh
./deploy.sh
```
`deploy.sh` 会自动检测并安装 Docker 和 Docker-Compose，构建镜像并在后台守护启动。

### 3. 查看运行状态与日志
```bash
# 查看运行中的容器
docker ps

# 查看实时日志
docker logs -f tagswap-app
```

---

## 三、 方式 B：常规命令行直接部署（如果不使用 Docker）

### 1. 安装基础系统依赖
```bash
sudo apt update && sudo apt install -y python3 python3-pip python3-venv git curl libgl1 libglib2.0-0
```

### 2. 安装 Node.js 20 LTS
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

### 3. 安装 Python AI 引擎依赖
```bash
cd /www/wwwroot/tagswap
pip3 install -r backend/requirements.txt
```

### 4. 构建并启动前端 (Next.js)
```bash
npm ci
npm run build

# 使用 PM2 进行常驻后台守护运行
sudo npm install -g pm2
pm2 start "npm run start -- -p 3000" --name tagswap-web
pm2 start "python3 backend/server.py" --name tagswap-ai
pm2 save
pm2 startup
```

---

## 四、 开放服务器安全组与端口

在阿里云、腾讯云或云厂商控制台的 **【安全组 / 防火墙】** 中放行以下端口：
* **3000 端口**：Web 界面访问（可在浏览器打开 `http://<服务器公网IP>:3000`）。
* **8000 端口**：FastAPI 后端模型接口（`http://<服务器公网IP>:8000/docs` 可查看交互式 Swagger API）。
* **80 / 443 端口**：若绑定域名及配置 HTTPS 证书。

---

## 五、 绑定独立域名与开启 HTTPS（Nginx 反向代理示例）

在服务器 `/etc/nginx/sites-available/tagswap` 中配置：

```nginx
server {
    listen 80;
    server_name yourdomain.com; # 替换为你的域名

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        client_max_body_size 50M;
    }

    # 可选：直接把 AI 接口映射到同一域名
    location /ai/ {
        proxy_pass http://127.0.0.1:8000/;
        proxy_set_header Host $host;
        client_max_body_size 50M;
    }
}
```

启用配置并申请免费 SSL 证书：
```bash
sudo ln -s /etc/nginx/sites-available/tagswap /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# 申请免费 HTTPS (Let's Encrypt)
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 六、 本地开发与服务器测试验证

* **Web 工作台**：`http://localhost:3000`
* **Python AI 独立服务测试**：
  ```bash
  python backend/server.py
  ```
  浏览器打开 `http://localhost:8000/docs` 即可在线上传图片测试：
  - `/api/tag/detect`（自动定位与检测领标）
  - `/api/tag/swap-size`（原位消除与改码）
  - `/api/tag/swap-full`（把整张标换成目标新标牌）
