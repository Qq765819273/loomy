/* LOOMY 重建版：纯静态，无接口调用；作品卡片用本地示例数据渲染 */
(() => {
  "use strict";

  const WORKS = [
    { title: "品牌重塑：手作食品", summary: "从包装到门店物料的一整套视觉更新，定位从「传统」转向「日常可负担的讲究」。", tags: ["品牌定位", "视觉规范"] },
    { title: "产品官网：工业传感器", summary: "把 40 页说明书压缩成 6 屏落地页，采购方能在一屏内看到参数与对比。", tags: ["信息架构", "前端实现"] },
    { title: "作品集：独立开发者", summary: "单页作品集 + 项目详情，加载预算控制在 120 KB 以内。", tags: ["单页站点", "性能"] },
  ];

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  function renderWorks() {
    const box = document.getElementById("work-grid");
    if (!box) return;
    box.innerHTML = WORKS.map(
      (work) => `<article class="card">
        <div class="work-thumb" aria-hidden="true"></div>
        <h3>${escapeHtml(work.title)}</h3>
        <p>${escapeHtml(work.summary)}</p>
        <div class="work-meta">${work.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
      </article>`,
    ).join("");
  }

  function wireForm() {
    const form = document.getElementById("contact-form");
    const hint = document.getElementById("contact-hint");
    if (!form || !hint) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      if (!name) {
        hint.textContent = "请先填称呼";
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        hint.textContent = "邮箱格式看起来不对";
        return;
      }
      // 静态站点没有后端：只做本地反馈，绝不假装已发送
      hint.textContent = "这是静态演示页，内容未发送、也未保存（没有后端）。";
    });
  }

  renderWorks();
  wireForm();
})();
