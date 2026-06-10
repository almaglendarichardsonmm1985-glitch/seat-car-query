const form = document.querySelector("#query-form");
const input = document.querySelector("#name-input");
const result = document.querySelector("#result");

let students = [];

function setResult(message, type = "") {
  result.className = `result ${type}`.trim();
  result.innerHTML = message;
}

async function loadData() {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) {
      throw new Error("data.json 加载失败");
    }
    students = await response.json();
    setResult("请输入姓名后点击查询。");
  } catch (error) {
    setResult("数据加载失败，请先生成 data.json 并通过本地服务器访问页面。", "error");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = input.value.trim();
  if (!name) {
    setResult("请输入姓名。", "error");
    input.focus();
    return;
  }

  const student = students.find((item) => item.name === name);
  if (!student) {
    setResult("未查询到信息，请检查姓名是否输入正确", "error");
    return;
  }

  setResult(
    `<div><strong>姓名：</strong>${student.name}</div>
     <div><strong>座号：</strong>${student.seat}</div>
     <div><strong>车号：</strong>${student.car}</div>`,
    "success"
  );
});

loadData();
