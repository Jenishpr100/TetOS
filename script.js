let z = 1;

function openWin(id) {
  const w = document.getElementById(id);
  w.style.display = "block";
  w.style.zIndex = ++z;
  w.style.top ||= "100px";
  w.style.left ||= "100px";
}

function closeWin(id) {
  document.getElementById(id).style.display = "none";
}

function toggleStart() {
  const m = document.getElementById("startMenu");
  m.style.display = m.style.display === "block" ? "none" : "block";
}

// clock
setInterval(() => {
  clock.textContent = new Date().toLocaleTimeString();
}, 1000);

// draggable windows
document.querySelectorAll(".window").forEach(win => {
  const bar = win.querySelector(".bar");
  bar.onmousedown = e => {
    win.style.zIndex = ++z;
    let ox = e.clientX - win.offsetLeft;
    let oy = e.clientY - win.offsetTop;
    document.onmousemove = e =>
      win.style.cssText += `left:${e.clientX-ox}px;top:${e.clientY-oy}px;`;
    document.onmouseup = () => document.onmousemove = null;
  };

  // resize
  const r = win.querySelector(".resize");
  r.onmousedown = e => {
    let ow = win.offsetWidth;
    let oh = win.offsetHeight;
    let ox = e.clientX;
    let oy = e.clientY;
    document.onmousemove = e =>
      win.style.cssText +=
        `width:${ow+e.clientX-ox}px;height:${oh+e.clientY-oy}px;`;
    document.onmouseup = () => document.onmousemove = null;
  };
});

function maximizeWin(btn) {
  const w = btn.closest(".window");
  if (!w.dataset.max) {
    w.dataset.old = w.style.cssText;
    w.style.cssText = `
      left:0;top:0;width:100vw;height:calc(100vh - 40px);z-index:${++z}`;
    w.dataset.max = true;
  } else {
    w.style.cssText = w.dataset.old;
    w.dataset.max = "";
  }
}



const term = {
  cwd: "/home/tetos",
  fs: {
    "/home/tetos": ["notes.txt", "music", "docs"],
    "/home/tetos/docs": ["readme.md"],
  },
  startTime: Date.now()
};

termIn.addEventListener("keydown", e => {
  if (e.key !== "Enter") return;

  const input = termIn.value.trim();
  termIn.value = "";
  print(`> ${input}`);

  if (!input) return;

  const [cmd, ...args] = input.split(" ");
  const arg = args.join(" ");

  switch (cmd) {

    case "help":
      print("try `sudo help`");
      break;

    case "sudo":
      if (arg === "help") {
        print(`
COMMANDS:
help, clear, date, time, whoami, hostname, uptime
ls, cd, pwd, cat, mkdir, touch, rm
echo, calc, neofetch, teto, fortune
open, openurl
theme pink|dark
panic, crash, reboot
        `);
      } else print("sudo: permission denied (jk)");
      break;

    case "clear":
      termOut.innerHTML = "";
      break;

    case "date":
      print(new Date().toDateString());
      break;

    case "time":
      print(new Date().toLocaleTimeString());
      break;

    case "uptime":
      print(`${Math.floor((Date.now() - term.startTime)/1000)}s`);
      break;

    case "whoami":
      print("tetos_user");
      break;

    case "hostname":
      print("tetos.local");
      break;

    case "pwd":
      print(term.cwd);
      break;

    case "ls":
      print((term.fs[term.cwd] || []).join("  ") || "(empty)");
      break;

    case "cd":
      if (!arg) break;
      const path = term.cwd + "/" + arg;
      if (term.fs[path]) term.cwd = path;
      else print("cd: no such directory");
      break;

    case "cat":
      print(`cat: ${arg}: fake file contents`);
      break;

    case "touch":
      term.fs[term.cwd] ??= [];
      term.fs[term.cwd].push(arg);
      print(`created ${arg}`);
      break;

    case "mkdir":
      term.fs[term.cwd + "/" + arg] = [];
      print(`dir created: ${arg}`);
      break;

    case "rm":
      print(`${arg} deleted (probably)`);
      break;

    case "echo":
      print(arg);
      break;

    case "calc":
      try {
        print(eval(arg));
      } catch {
        print("math skill issue");
      }
      break;

    case "neofetch":
      print(`
TetOS
OS: TetOS
Host: browser
Kernel: fake.js
Shell: teto-sh
Mascot: Kasane Teto
      `);
      break;

    case "teto":
      print("Kasane Teto is running this OS fr");
      break;

    case "fortune":
      print([
        "you will break prod today",
        "it works on my machine",
        "trust the process",
        "undefined is not a function"
      ][Math.floor(Math.random()*4)]);
      break;

    case "open":
      openWin(arg);
      break;

    case "openurl":
      openWin("browser");
      browserURL.value = arg;
      goURL();
      break;

    case "theme":
      setTheme(arg);
      break;

    case "panic":
      print("KERNEL PANIC!!!");
      document.body.style.filter = "invert(1)";
      break;

    case "crash":
      document.body.innerHTML = "<h1>💀 TetOS crashed</h1>";
      break;

    case "reboot":
      location.reload();
      break;

    default:
      print("command not found");
  }

  termOut.scrollTop = termOut.scrollHeight;
});

function print(msg) {
  termOut.innerHTML += `<div>${msg}</div>`;
}







function setTheme(theme) {

  document.body.style.background = "";

  document.body.className = "";

  document.body.classList.add(theme);
}



document.getElementById("browserURL").addEventListener("keydown", e => {
  if (e.key === "Enter") goURL();
});


function setCustomBG(input) {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {

    document.body.className = "";

    document.body.style.background =
      `url(${reader.result}) center / cover no-repeat`;
  };
  reader.readAsDataURL(file);
}
