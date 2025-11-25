console.log("[SpamHelper] Content script loaded (REAL MODE).");

let lastEmailText = null;   // 记录上一次已经分类过的内容，避免重复请求
let loggingSubjectOnce = false;

// 从当前页面抓取邮件内容
function getCurrentEmailText() {
  const subjectNode = document.querySelector("h2.hP");
  const bodyNode = document.querySelector("div.a3s");

  const subject = subjectNode ? subjectNode.innerText : "";
  const body = bodyNode ? bodyNode.innerText : "";

  if (!subject && !body) {
    return null;
  }

  if (!loggingSubjectOnce && subjectNode) {
    console.log("[SpamHelper] Subject node found, subject =", subject);
    loggingSubjectOnce = true;
  }

  return `Subject: ${subject}\n\n${body}`;
}

// 创建或更新 badge
function updateBadge(text, bgColor) {
  const subjectNode = document.querySelector("h2.hP");
  if (!subjectNode) return;

  let badge = document.querySelector("#spam-helper-badge");
  if (!badge) {
    badge = document.createElement("span");
    badge.id = "spam-helper-badge";
    badge.style.marginLeft = "12px";
    badge.style.padding = "2px 6px";
    badge.style.borderRadius = "4px";
    badge.style.fontSize = "12px";
    badge.style.fontWeight = "bold";
    badge.style.color = "#000";
    subjectNode.parentElement.appendChild(badge);
  }

  badge.textContent = text;
  badge.style.backgroundColor = bgColor;
}

// 调用本地 FastAPI 进行分类
async function classifyCurrentEmail() {
  const emailText = getCurrentEmailText();
  if (!emailText) {
    // 页面上还没有真正的邮件内容
    return;
  }

  // 如果内容没变，就不重复请求
  if (emailText === lastEmailText) {
    return;
  }
  lastEmailText = emailText;

  console.log("[SpamHelper] Sending email text to local API...");
  updateBadge("CHECKING...", "#eeeeee");

  try {
    const res = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: emailText,
        threshold: 0.5
      })
    });

    if (!res.ok) {
      console.error("[SpamHelper] API error status:", res.status);
      updateBadge("API ERR", "#ffcccc");
      return;
    }

    const data = await res.json();
    console.log("[SpamHelper] Result from API:", data);

    const label = data.label || "UNKNOWN";
    const prob = typeof data.prob_spam === "number" ? data.prob_spam : 0;

    if (label === "SPAM") {
      updateBadge(`SPAM (${prob.toFixed(3)})`, "#ffcccc");
    } else if (label === "HAM") {
      updateBadge(`HAM (${prob.toFixed(3)})`, "#ccffcc");
    } else {
      updateBadge(`UNKNOWN (${prob.toFixed(3)})`, "#ffffcc");
    }
  } catch (e) {
    console.error("[SpamHelper] Failed to call local API:", e);
    updateBadge("API ERROR", "#ffcccc");
  }
}

// 每 2 秒尝试分类一次（打开新邮件就会触发一次）
setInterval(() => {
  try {
    classifyCurrentEmail();
  } catch (e) {
    console.error("[SpamHelper] Error in classifyCurrentEmail:", e);
  }
}, 2000);

console.log("[SpamHelper] Interval-based classifier started.");
