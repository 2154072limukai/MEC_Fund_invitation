# EmailJS 邮件发送配置指南

## 概述
ContactForm组件已集成EmailJS服务，可以实现从前端直接发送邮件到指定邮箱。

## 配置步骤

### 1. 注册EmailJS账号
1. 访问 [EmailJS官网](https://www.emailjs.com/)
2. 注册免费账号（免费版每月可发送200封邮件）

### 2. 创建Email服务
1. 登录EmailJS控制台
2. 进入 **Email Services** 页面
3. 点击 **Add New Service**
4. 选择您的邮件服务提供商（Gmail、Outlook等）
5. 按照提示连接您的邮箱账号
6. 记录下 **Service ID**（例如：`service_xxxxxxx`）

### 3. 创建邮件模板
1. 进入 **Email Templates** 页面
2. 点击 **Create New Template**
3. 使用以下模板内容：

```
主题：{{subject}}

收件人：{{to_email}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

发件人信息：
- 姓名：{{from_name}}
- 邮箱：{{from_email}}
- 公司：{{company}}
- 电话：{{phone}}
- 投资者类型：{{investor_type}}
- 咨询内容：{{inquiry}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

4. 在模板设置中：
   - **To Email**: 设置为 `{{to_email}}` 或直接填写 `it.mee@outlook.com`
   - **From Name**: `{{from_name}}`
   - **From Email**: `{{from_email}}`
   - **Subject**: `{{subject}}`
   - **Content**: 使用上面的模板内容

5. 记录下 **Template ID**（例如：`template_xxxxxxx`）

### 4. 获取Public Key
1. 进入 **Account** > **General** 页面
2. 找到 **Public Key**
3. 复制该密钥

### 5. 更新代码配置
打开 `src/components/ContactForm.jsx` 文件，找到以下配置行（约第34-37行）：

```javascript
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // 替换为您的EmailJS Service ID
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // 替换为您的EmailJS Template ID
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // 替换为您的EmailJS Public Key
const RECIPIENT_EMAIL = 'it.mee@outlook.com'; // 收件人邮箱
```

将 `YOUR_SERVICE_ID`、`YOUR_TEMPLATE_ID` 和 `YOUR_PUBLIC_KEY` 替换为您在EmailJS中获取的实际值。

### 6. 测试功能
1. 启动应用：`npm start`
2. 填写表单并提交
3. 检查收件箱是否收到邮件

## 功能说明

### 邮件内容格式
提交表单后，系统会自动生成格式化的邮件内容，包括：
- 联系人信息（姓名、邮箱、公司、电话、投资者类型）
- 咨询内容
- 提交时间

### 错误处理
- 如果邮件发送失败，会显示错误提示
- 用户可以直接联系 `it.mee@outlook.com`

### 加载状态
- 提交时按钮会显示"发送中..."并禁用
- 发送成功后显示成功提示
- 表单会自动清空

## 注意事项

1. **安全性**：EmailJS的Public Key是公开的，但只能用于发送邮件，不会泄露您的邮箱密码
2. **免费额度**：免费版每月200封邮件，超出后需要升级
3. **模板变量**：确保EmailJS模板中的变量名与代码中的 `templateParams` 对象键名一致
4. **收件人设置**：可以在EmailJS模板中直接设置收件人，也可以在代码中通过 `to_email` 参数传递

## 替代方案

如果不想使用EmailJS，也可以考虑：
1. **mailto链接**：使用浏览器默认邮件客户端（用户体验较差）
2. **后端API**：创建Node.js后端使用nodemailer发送邮件（需要服务器）
3. **第三方服务**：使用Formspree、Getform等表单提交服务

## 故障排除

### 邮件发送失败
1. 检查EmailJS配置是否正确
2. 检查网络连接
3. 查看浏览器控制台错误信息
4. 确认EmailJS账号未超出免费额度

### 收不到邮件
1. 检查垃圾邮件文件夹
2. 确认EmailJS模板中的收件人设置正确
3. 检查邮箱服务提供商的过滤规则
