# Python 环境修复指南（Windows）

当前现象：`python` 指向 `WindowsApps\python.exe` 占位程序，无法真正运行解释器。

---

## 1) 关闭 Windows 的 App Execution Alias（推荐）
1. 打开：`设置 -> 应用 -> 应用执行别名`
2. 找到：
   - `python.exe`
   - `python3.exe`
3. 关闭这两个开关

---

## 2) 安装真实 Python
1. 安装 Python 3.11 或 3.12（官网安装包）
2. 安装时勾选：`Add python.exe to PATH`
3. 安装完成后重开终端

---

## 3) 验证命令（必须通过）
在新终端执行：

```powershell
python --version
pip --version
where python
```

通过标准：
- `python --version` 有版本号
- `pip --version` 有版本号
- `where python` 第一条不是 `WindowsApps\python.exe`

---

## 4) 安装后端依赖并启动
```powershell
cd D:\fishwork\server
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

健康检查：
- `http://127.0.0.1:8000/healthz`
- `http://127.0.0.1:8000/docs`

---

## 5) 启动前端联调
```powershell
cd D:\fishwork
npm run dev -- --host 127.0.0.1 --port 5173
```

