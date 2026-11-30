"use strict";

const languageNames = { "zh-Hant": "繁體中文", en: "English", "zh-Hans": "简体中文" };
const translations = {
  "Mock interview": ["模擬面試", "模拟面试"],
  "Start mock interview": ["開始模擬面試", "开始模拟面试"],
  "Interview transcript": ["面試紀錄", "面试记录"],
  "Interview question {number} of {total}": ["面試問題 {number}／{total}", "面试问题 {number}／{total}"],
  "Your answer": ["你的回答", "你的回答"],
  "Submit answer": ["送出回答", "提交回答"],
  "Get feedback now": ["立即取得回饋", "立即获取反馈"],
  "Restart interview": ["重新開始面試", "重新开始面试"],
  "Interview feedback": ["面試回饋", "面试反馈"],
  "The job details, relevant experience, and interview answers are sent to your configured AI provider. The interview stays in this tab.": ["職缺詳情、相關經驗及面試回答會傳送至你設定的 AI 服務。面試紀錄只會保留在此分頁。", "职位详情、相关经验及面试回答会发送至你设置的 AI 服务。面试记录只会保留在此标签页。"],
  "No translations matched the source IDs after retrying. Your saved details were kept.": ["重試後仍無法將譯文對應至原文段落，已保留原有資料。", "重试后仍无法将译文对应至原文段落，已保留原有资料。"],
  "Translation was incomplete. Your previous bilingual table was kept.": ["翻譯未完成，已保留原有雙語表格。", "翻译未完成，已保留原有双语表格。"],
  "Repairing the AI response format…": ["正在重新整理 AI 回應格式…", "正在重新整理 AI 响应格式…"],
  "The AI response could not be matched to the source text. Your job description was kept.": ["AI 回應無法對應原文，已保留工作內容。請再次按「整理並翻譯」。", "AI 响应无法对应原文，已保留工作内容。请再次点击“整理并翻译”。"],
  "The AI did not return readable JSON after retrying. Your job description was kept.": ["自動重試後仍未收到可解析的 JSON，已保留工作內容。請確認模型支援 JSON 輸出。", "自动重试后仍未收到可解析的 JSON，已保留工作内容。请确认模型支持 JSON 输出。"],
  "Bilingual details saved. Some rows could not be verified and were skipped. Review the original description for missing details.": ["已儲存雙語詳情，部分無法核對原文的列已略過，請查閱原始工作內容確認遺漏資料。", "已保存双语详情，部分无法核对原文的行已跳过，请查阅原始工作内容确认遗漏资料。"],
  "Test connection": ["測試連線", "测试连接"],
  "Testing connection…": ["正在測試連線…", "正在测试连接…"],
  "Connection successful. The selected model returned text.": ["連線成功，所選模型已回傳文字。", "连接成功，所选模型已返回文字。"],
  "The test sends a short prompt to the selected model and may use API credits.": ["測試會向所選模型傳送簡短提示，可能使用 API 額度。", "测试会向所选模型发送简短提示，可能使用 API 额度。"],
  "No reliable job details were found. Existing details were kept. Open the original and paste the responsibilities and requirements.": ["未找到可靠的工作內容，已保留原有資料。請開啟原始網頁，貼上工作職責及入職要求。", "未找到可靠的工作内容，已保留原有资料。请打开原始网页，粘贴工作职责及入职要求。"],
  "Jobdesk — Job link workspace": ["Jobdesk — 求職工作台", "Jobdesk — 求职工作台"],
  "Language": ["語言", "语言"],
  "Saved on this device": ["已儲存於此裝置", "已保存于此设备"],
  "AI settings": ["AI 設定", "AI 设置"],
  "THE JOB LINK WORKSPACE": ["求職工作台", "求职工作台"],
  "Your job search, in one place.": ["集中管理每個求職機會。", "集中管理每个求职机会。"],
  "Save job links as you find them and review each posting side by side.": ["儲存職缺連結，自動擷取內容，以雙語對照查看工作詳情。", "保存职位链接，自动提取内容，以双语对照查看工作详情。"],
  "Saved jobs": ["已儲存的職缺", "已保存的职位"],
  "Add a job link": ["新增職缺連結", "新增职位链接"],
  "Save link": ["儲存連結", "保存链接"],
  "Auto-extract new links": ["自動擷取新連結", "自动提取新链接"],
  "Extraction sends the public job URL to Jina Reader when direct access fails. Translation sends extracted text to your configured AI provider.": ["直接讀取失敗時，會將公開職缺網址傳送至 Jina Reader。翻譯時會將擷取的內容傳送至你設定的 AI 服務。", "直接读取失败时，会将公开职位网址发送至 Jina Reader。翻译时会将提取的内容发送至你设置的 AI 服务。"],
  "Search saved jobs": ["搜尋已儲存的職缺", "搜索已保存的职位"],
  "Saved job links": ["已儲存的職缺連結", "已保存的职位链接"],
  "No saved jobs yet": ["尚未儲存職缺", "尚未保存职位"],
  "Your saved links will appear here.": ["儲存的連結會顯示在這裡。", "保存的链接会显示在这里。"],
  "Job preview": ["職缺詳情", "职位详情"],
  "Open original": ["開啟原始網頁", "打开原始网页"],
  "No job selected": ["尚未選擇職缺", "尚未选择职位"],
  "Paste a job link to get started, then select it from your list to review it here.": ["貼上職缺連結，再從清單中選擇職缺，即可在這裡查看。", "粘贴职位链接，再从列表中选择职位，即可在这里查看。"],
  "Try a sample job": ["試用範例職缺", "试用示例职位"],
  "Edit job": ["編輯職缺", "编辑职位"],
  "Preview view": ["檢視方式", "查看方式"],
  "Details & notes": ["詳情與筆記", "详情与笔记"],
  "Website": ["原始網站", "原始网站"],
  "AI tools": ["AI 工具", "AI 工具"],
  "Extract from website": ["從網站擷取", "从网站提取"],
  "Organize & translate": ["整理並翻譯", "整理并翻译"],
  "If the preview is blank or blocked, use": ["若預覽空白或遭封鎖，請選擇", "若预览空白或被拦截，请选择"],
  "or": ["或", "或"],
  "Hide preview": ["隱藏預覽", "隐藏预览"],
  "External posting": ["外部職缺網站", "外部职位网站"],
  "Try embedded preview": ["嘗試內嵌預覽", "尝试内嵌预览"],
  "Add job description": ["新增工作內容", "新增工作内容"],
  "Task": ["任務", "任务"],
  "Summarize the posting": ["摘要工作內容", "摘要工作内容"],
  "Compare my experience": ["比較我的經驗", "比较我的经验"],
  "Prepare for an interview": ["準備面試", "准备面试"],
  "Draft a cover letter": ["撰寫求職信", "撰写求职信"],
  "Your relevant experience": ["你的相關經驗", "你的相关经验"],
  "(optional)": ["（選填）", "（选填）"],
  "(required)": ["（必填）", "（必填）"],
  "Paste relevant skills, achievements, or resume excerpts. Leave out contact details.": ["貼上相關技能、成就或履歷節錄，請省略聯絡資料。", "粘贴相关技能、成就或简历节选，请省略联系资料。"],
  "Generating sends the job description, saved title, company, location, and the experience entered above to your provider. Personal notes are not sent.": ["產生內容時會將工作內容、職稱、公司、地點及以上經驗傳送至你的 AI 服務，私人筆記不會傳送。", "生成内容时会将工作内容、职位名称、公司、地点及以上经验发送至你的 AI 服务，私人笔记不会发送。"],
  "Generate": ["產生內容", "生成内容"],
  "Cancel request": ["取消請求", "取消请求"],
  "AI result": ["AI 結果", "AI 结果"],
  "Copy": ["複製", "复制"],
  "Check the result against the original posting before using it.": ["使用前請核對原始職缺內容。", "使用前请核对原始职位内容。"],
  "Your personal job tracker": ["你的個人求職管理工具", "你的个人求职管理工具"],
  "Links and notes stay in this browser.": ["連結及筆記儲存在此瀏覽器。", "链接及笔记保存在此浏览器。"],
  "Edit saved job": ["編輯已儲存職缺", "编辑已保存职位"],
  "Close editor": ["關閉編輯視窗", "关闭编辑窗口"],
  "Keep the details you want to come back to.": ["儲存之後要查閱的工作內容。", "保存之后要查阅的工作内容。"],
  "Job title": ["職稱", "职位名称"],
  "Company": ["公司", "公司"],
  "Location": ["工作地點", "工作地点"],
  "Job description": ["工作內容", "工作内容"],
  "Paste the posting text from the original site…": ["貼上原始網站的工作內容…", "粘贴原始网站的工作内容…"],
  "Personal notes": ["私人筆記", "私人笔记"],
  "Keep private notes for later…": ["記錄你的私人筆記…", "记录你的私人笔记…"],
  "Remove job": ["移除職缺", "移除职位"],
  "Cancel": ["取消", "取消"],
  "Save changes": ["儲存變更", "保存更改"],
  "Remove this saved link and its notes?": ["要移除此連結及筆記嗎？", "要移除此链接及笔记吗？"],
  "Keep job": ["保留職缺", "保留职位"],
  "Remove": ["移除", "移除"],
  "Close AI settings": ["關閉 AI 設定", "关闭 AI 设置"],
  "Use an OpenAI-compatible Chat Completions API that allows requests from this site in a browser.": ["使用相容 OpenAI Chat Completions、且允許瀏覽器請求的 API。", "使用兼容 OpenAI Chat Completions、且允许浏览器请求的 API。"],
  "API base URL": ["API 基礎網址", "API 基础网址"],
  "Model ID": ["模型 ID", "模型 ID"],
  "Model ID from your provider": ["服務供應商提供的模型 ID", "服务提供商提供的模型 ID"],
  "API key": ["API 金鑰", "API 密钥"],
  "Jina Reader key (optional)": ["Jina Reader 金鑰（選填）", "Jina Reader 密钥（选填）"],
  "Stored in this browser and sent only to r.jina.ai. Leave blank to keep the current Reader key.": ["儲存在此瀏覽器，僅傳送至 r.jina.ai。留空可保留現有 Reader 金鑰。", "保存在此浏览器，仅发送至 r.jina.ai。留空可保留现有 Reader 密钥。"],
  "Reader authentication required. Add a Jina Reader key in AI settings, or paste the posting text.": ["網頁讀取服務要求驗證。請在 AI 設定輸入 Jina Reader 金鑰，或貼上工作內容。", "网页读取服务要求验证。请在 AI 设置输入 Jina Reader 密钥，或粘贴工作内容。"],
  "The API key is stored in this browser. Use it on a trusted device. Leave it blank if your provider requires no key.": ["API 金鑰會儲存在此瀏覽器，請使用信任的裝置。服務無需驗證時可留空。", "API 密钥会保存在此浏览器，请使用信任的设备。服务无需验证时可留空。"],
  "Could not update saved AI settings. Check that this browser allows site storage.": ["無法更新已儲存的 AI 設定，請確認瀏覽器允許此網站儲存資料。", "无法更新已保存的 AI 设置，请确认浏览器允许此网站保存数据。"],
  "Leave blank to keep the current key for this endpoint.": ["留空可保留此 API 的現有金鑰。", "留空可保留此 API 的现有密钥。"],
  "Disconnect": ["中斷連線", "断开连接"],
  "Save settings": ["儲存設定", "保存设置"],
  "Changes may not persist": ["變更可能無法保留", "更改可能无法保留"],
  "Browser storage is unavailable or full. Changes may not survive a reload.": ["瀏覽器儲存空間已滿或無法使用，重新載入後可能遺失變更。", "浏览器存储空间已满或无法使用，重新加载后可能丢失更改。"],
  "Sample posting": ["範例職缺", "示例职位"],
  "Job on {domain}": ["{domain} 的職缺", "{domain} 的职位"],
  "{count} saved jobs": ["已儲存 {count} 個職缺", "已保存 {count} 个职位"],
  "No matches": ["沒有相符職缺", "没有匹配职位"],
  "Try a different title, company, or link.": ["請嘗試其他職稱、公司或連結。", "请尝试其他职位名称、公司或链接。"],
  "Not added": ["尚未填寫", "尚未填写"],
  "Saved": ["儲存日期", "保存日期"],
  "Unknown": ["未知", "未知"],
  "Source": ["來源", "来源"],
  "Open sample posting": ["開啟範例職缺", "打开示例职位"],
  "Job link": ["職缺連結", "职位链接"],
  "No description saved. Open the original posting and paste its text here, even if the site blocks previews.": ["尚未儲存工作內容。可自動擷取，或開啟原始網頁後貼上內容。", "尚未保存工作内容。可自动提取，或打开原始网页后粘贴内容。"],
  "No notes yet.": ["尚無筆記。", "尚无笔记。"],
  "Website preview: {title}": ["網站預覽：{title}", "网站预览：{title}"],
  "This link uses HTTP and can’t be embedded on this secure page. Open the original to view it.": ["此連結使用 HTTP，無法在安全網頁內嵌顯示。請開啟原始網頁。", "此链接使用 HTTP，无法在安全网页内嵌显示。请打开原始网页。"],
  "Some job sites block embedded previews. Open the original for the full posting, or try a preview here.": ["部分求職網站封鎖內嵌預覽。請開啟原始網頁查看完整內容，或嘗試預覽。", "部分求职网站拦截内嵌预览。请打开原始网页查看完整内容，或尝试预览。"],
  "Link saved.": ["已儲存連結。", "已保存链接。"],
  "Link added for this session only.": ["連結僅在此工作階段保留。", "链接仅在此会话保留。"],
  "Enter a valid job link, such as https://company.com/careers/designer.": ["請輸入有效的職缺網址，例如 https://company.com/careers/designer。", "请输入有效的职位网址，例如 https://company.com/careers/designer。"],
  "This link is already in your list.": ["此連結已在清單中。", "此链接已在列表中。"],
  "Changes apply for this session only.": ["變更僅在此工作階段保留。", "更改仅在此会话保留。"],
  "Job removed.": ["已移除職缺。", "已移除职位。"],
  "Job removed for this session only.": ["僅在此工作階段移除職缺。", "仅在此会话移除职位。"],
  "Add the posting text before generating. A link alone is not enough.": ["請先擷取或貼上工作內容。", "请先提取或粘贴工作内容。"],
  "Provider: {host} · Model: {model}": ["服務：{host} · 模型：{model}", "服务：{host} · 模型：{model}"],
  "No AI provider configured.": ["尚未設定 AI 服務。", "尚未设置 AI 服务。"],
  "Enter an HTTPS base URL (or local HTTP URL) and a model ID. Remove any query string or fragment.": ["請輸入 HTTPS 基礎網址（或本機 HTTP 網址）及模型 ID，並移除查詢參數及片段。", "请输入 HTTPS 基础网址（或本机 HTTP 网址）及模型 ID，并移除查询参数及片段。"],
  "Open Jobdesk over HTTPS before entering an API key.": ["請透過 HTTPS 開啟 Jobdesk 後輸入 API 金鑰。", "请通过 HTTPS 打开 Jobdesk 后输入 API 密钥。"],
  "Request canceled.": ["已取消請求。", "已取消请求。"],
  "Result copied.": ["已複製結果。", "已复制结果。"],
  "Result selected. Copy it with your browser's copy command.": ["已選取結果，請使用瀏覽器的複製功能。", "已选中结果，请使用浏览器的复制功能。"],
  "Add your relevant experience for this task.": ["請填寫此任務所需的相關經驗。", "请填写此任务所需的相关经验。"],
  "Waiting for your provider…": ["正在等待 AI 服務回應…", "正在等待 AI 服务响应…"],
  "No text was returned. Check that the endpoint supports OpenAI-compatible Chat Completions and that the model returns text.": ["未收到文字，請確認 API 相容 Chat Completions 且模型支援文字輸出。", "未收到文字，请确认 API 兼容 Chat Completions 且模型支持文字输出。"],
  "Result ready.": ["結果已產生。", "结果已生成。"],
  "The provider took too long to respond. Try again.": ["AI 服務回應逾時，請重試。", "AI 服务响应超时，请重试。"],
  "Could not reach the API. Check the URL and connection, and make sure the provider allows browser requests from Jobdesk (CORS). Redirects are not followed.": ["無法連接 API。請檢查網址、網絡及服務是否允許 Jobdesk 的跨域請求（CORS）。API 重新導向不受支援。", "无法连接 API。请检查网址、网络及服务是否允许 Jobdesk 的跨域请求（CORS）。API 重定向不受支持。"],
  "The provider rejected access. Check your API key and model permissions in AI settings.": ["AI 服務拒絕存取，請檢查金鑰及模型權限。", "AI 服务拒绝访问，请检查密钥及模型权限。"],
  "The endpoint or model was not found. Check the API base URL and model ID.": ["找不到 API 或模型，請檢查基礎網址及模型 ID。", "找不到 API 或模型，请检查基础网址及模型 ID。"],
  "The provider is rate-limiting requests or your quota is exhausted. Check usage or try again later.": ["AI 服務已達請求限制或額度用盡，請稍後重試。", "AI 服务已达请求限制或额度用尽，请稍后重试。"],
  "The provider returned HTTP {status}. Check the provider's API settings and try again.": ["AI 服務回傳 HTTP {status}，請檢查設定後重試。", "AI 服务返回 HTTP {status}，请检查设置后重试。"],
  "Posting summary": ["職缺摘要", "职位摘要"],
  "Experience comparison": ["經驗比較", "经验比较"],
  "Interview preparation": ["面試準備", "面试准备"],
  "Cover letter draft": ["求職信草稿", "求职信草稿"],
  "Bilingual job details": ["工作詳情雙語對照", "工作详情双语对照"],
  "Field": ["欄位", "字段"],
  "Original": ["原文", "原文"],
  "Translation ({language})": ["譯文（{language}）", "译文（{language}）"],
  "Reading the job website…": ["正在讀取職缺網站…", "正在读取职位网站…"],
  "Organizing and translating…": ["正在整理欄位及翻譯…", "正在整理字段及翻译…"],
  "Job details extracted. Configure AI to organize and translate them.": ["已擷取工作內容，請設定 AI 以整理欄位及翻譯。", "已提取工作内容，请设置 AI 以整理字段及翻译。"],
  "Bilingual details saved.": ["已儲存雙語工作詳情。", "已保存双语工作详情。"],
  "Could not read this website. Open the original and paste the job description, then organize and translate it.": ["無法讀取此網站。請開啟原始網頁並貼上工作內容，再整理及翻譯。", "无法读取此网站。请打开原始网页并粘贴工作内容，再整理及翻译。"],
  "Configure AI settings to translate this posting.": ["請先設定 AI 服務以翻譯此職缺。", "请先设置 AI 服务以翻译此职位。"],
  "Extract or paste a job description first.": ["請先擷取或貼上工作內容。", "请先提取或粘贴工作内容。"],
  "The AI returned invalid job details. Try again or use a different model.": ["AI 回傳的工作詳情格式無效，請重試或使用其他模型。", "AI 返回的工作详情格式无效，请重试或使用其他模型。"],
  "Translation is not yet available in this language. Choose Organize & translate.": ["尚無此語言的譯文，請選擇「整理並翻譯」。", "尚无此语言的译文，请选择“整理并翻译”。"],
  "Extracted text was shortened to 30,000 characters.": ["擷取內容已截取至 30,000 字元。", "提取内容已截取至 30,000 字符。"],
  "Extracted details have changed. Please try again.": ["工作內容已變更，請重新操作。", "工作内容已更改，请重新操作。"]
};

let currentLanguage = "zh-Hant";
try {
  const savedLanguage = localStorage.getItem("jobdesk.language");
  if (Object.hasOwn(languageNames, savedLanguage)) currentLanguage = savedLanguage;
} catch {}

function t(text, values = {}) {
  const translated = currentLanguage === "en" ? text : translations[text]?.[currentLanguage === "zh-Hant" ? 0 : 1] ?? text;
  return translated.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
}

const staticTranslations = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textWalker.nextNode()) {
  const textNode = textWalker.currentNode;
  const originalText = textNode.textContent.trim();
  if (translations[originalText]) {
    staticTranslations.push(() => { textNode.textContent = textNode.textContent.replace(/\S[\s\S]*\S|\S/, t(originalText)); });
  }
}
for (const target of document.querySelectorAll("[placeholder], [aria-label]")) {
  for (const attribute of ["placeholder", "aria-label"]) {
    const source = target.getAttribute(attribute);
    if (translations[source]) staticTranslations.push(() => target.setAttribute(attribute, t(source)));
  }
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.title = t("Jobdesk — Job link workspace");
  document.getElementById("language").value = currentLanguage;
  for (const translate of staticTranslations) translate();
}

document.getElementById("language").addEventListener("change", (event) => {
  currentLanguage = event.target.value;
  try { localStorage.setItem("jobdesk.language", currentLanguage); } catch {}
  applyLanguage();
  document.dispatchEvent(new Event("languagechange"));
});
applyLanguage();
