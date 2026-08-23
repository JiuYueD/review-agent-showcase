const scenarios = {
  daily: [
    { from: "agent", name: "复盘 Agent", text: "今天做复盘啦。先说说今天的任务完成情况吧？可以直接说：写报告✅、运动❌、读书⚠️。" },
    { from: "user", text: "写完了报告，运动没做，读书只完成了一半。" },
    { from: "agent", name: "复盘 Agent", text: "收到。今天的精力打几分？情绪是好、一般、低落、焦虑还是超载？" },
    { from: "user", text: "精力 6 分，情绪一般。" },
    { from: "agent", name: "复盘 Agent", text: "运动和读书没完全完成，主要卡在什么地方？时间不够、分心、任务太复杂，还是状态问题？" }
  ],
  quick: [
    { from: "agent", name: "复盘 Agent", text: "⚡ 快速模式开始。今天最重要的任务完成了吗？简短说就可以。" },
    { from: "user", text: "完成了，但已经很累。" },
    { from: "agent", name: "复盘 Agent", text: "辛苦了。现在精力几分？情绪怎么样？" },
    { from: "user", text: "3 分，有点超载。" },
    { from: "agent", name: "复盘 Agent", text: "明天只保留一件最重要的事即可。你想先完成什么？" }
  ],
  weekly: [
    { from: "agent", name: "复盘 Agent", text: "📅 本周复盘摘要（演示）\n复盘天数：5 / 7\n平均完成率：72%\n平均精力：6.8 / 10" },
    { from: "agent", name: "复盘 Agent", text: "本周最常见阻力：任务拆分不够具体。反复未完成的事项集中在“长时间、开放式”的任务上。" },
    { from: "user", text: "下周我最想改变的是拖延。" },
    { from: "agent", name: "复盘 Agent", text: "建议：把下周最重要的任务拆成第一个 15 分钟动作，并在每天复盘时只检查这个动作是否启动。" }
  ]
};

const messages = document.querySelector("#messages");
const choices = document.querySelectorAll(".demo-choice");

function renderScenario(name) {
  messages.innerHTML = "";
  scenarios[name].forEach((message, index) => {
    const item = document.createElement("div");
    item.className = `message ${message.from}`;
    item.style.animationDelay = `${index * 70}ms`;
    if (message.name) {
      const label = document.createElement("small");
      label.textContent = message.name;
      item.appendChild(label);
    }
    const body = document.createElement("span");
    body.textContent = message.text;
    item.appendChild(body);
    messages.appendChild(item);
  });
}

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    choices.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    choice.classList.add("active");
    choice.setAttribute("aria-selected", "true");
    renderScenario(choice.dataset.demo);
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderScenario("daily");
