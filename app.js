let scene = [];
let selected = null;

/* LOAD */
function loadScene() {
  const data = localStorage.getItem("scene");
  scene = data ? JSON.parse(data) : [];
  renderScene();
}

/* SAVE */
function saveScene() {
  localStorage.setItem("scene", JSON.stringify(scene));
  alert("Scene saved !");
}

/* CLEAR */
function clearScene() {
  scene = [];
  localStorage.removeItem("scene");
  renderScene();
}

/* RENDER */
function renderScene() {
  const workspace = document.getElementById("workspace");
  workspace.innerHTML = "";

  scene.forEach((obj, index) => {
    const el = document.createElement("div");

    el.className = "obj";
    el.style.left = obj.x + "px";
    el.style.top = obj.y + "px";

    el.innerHTML = `
      <model-viewer
        src="models/${obj.model}"
        camera-controls
        auto-rotate
      ></model-viewer>
      <button onclick="remove(${index})">❌</button>
    `;

    /* DRAG START */
    el.onmousedown = () => {
      selected = index;
    };

    workspace.appendChild(el);
  });
}

/* MOVE OBJECTS */
document.addEventListener("mousemove", (e) => {
  if (selected === null) return;

  scene[selected].x = e.clientX - 60;
  scene[selected].y = e.clientY - 60;

  renderScene();
});

/* STOP DRAG */
document.addEventListener("mouseup", () => {
  selected = null;
});

/* REMOVE */
function remove(index) {
  scene.splice(index, 1);
  renderScene();
}

/* INIT */
window.onload = loadScene;
