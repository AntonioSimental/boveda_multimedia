const { app, BrowserWindow, Menu, ipcMain, dialog } = require("electron");
const path = require("path");
const crypto = require("crypto");
const fs = require("fs");
const isDev = !app.isPackaged;

//
// Configuración de clave e IV para AES
//

// el mismo para todos como ejemplo
const ENCRYPTION_KEY = crypto
  .createHash("sha256")
  .update("mi_clave_super_segura")
  .digest();
const IV = Buffer.alloc(16, 0);

app.on("ready", () => {
  const win = new BrowserWindow({
    width: 1080,
    height: 720,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isDev) {
    win.loadURL("http://localhost:5173/");
  } else {
    win.loadFile(path.join(__dirname, "..", "views", "dist", "index.html"));
  }
});

//
// Validación simulada de login
//

ipcMain.handle("login", (event, user, password) => {
  return user === "admin" && password === "admin";
});

//
// Abrir selector de archivo
//

ipcMain.handle("dialog:openFile", async () => {
  const result = await dialog.showOpenDialog({ properties: ["openFile"] });
  return result.canceled ? null : result.filePaths[0];
});

//
// Guardado de fotos encriptadas
//

ipcMain.handle("saveImage", (event, image) => {
  const userDataPath = app.getPath("userData");
  const imagesDir = path.join(userDataPath, "images");

  if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir, { recursive: true });

  const fileName = path.basename(image);
  const pathImage = path.join(imagesDir, fileName);

  // Leer archivo original
  const data = fs.readFileSync(image);

  // Encriptar con AES
  const cipher = crypto.createCipheriv("aes-256-cbc", ENCRYPTION_KEY, IV);
  const encrypted = Buffer.concat([cipher.update(data), cipher.final()]);

  fs.writeFileSync(pathImage, encrypted);

  return { name: fileName, path: pathImage };
});

// Obtener fotos desencriptadas
ipcMain.handle("getSavedImages", () => {
  const imagesDir = path.join(app.getPath("userData"), "images");
  if (!fs.existsSync(imagesDir)) return [];

  const files = fs.readdirSync(imagesDir);

  const images = files.map((file) => {
    const filePath = path.join(imagesDir, file);
    const encrypted = fs.readFileSync(filePath);

    // Desencriptar
    const decipher = crypto.createDecipheriv("aes-256-cbc", ENCRYPTION_KEY, IV);
    const decrypted = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]);

    const ext = path.extname(file).slice(1); // png, jpg, etc.
    return {
      name: file,
      base64: `data:image/${ext};base64,${decrypted.toString("base64")}`,
    };
  });

  return images;
});

//
// borrar imagenes
//

ipcMain.handle("deleteImg", (event, image) => {
  const pathImage = path.join(
    app.getPath("appData"),
    "Hidden Drive",
    "images",
    image,
  );

  fs.unlinkSync(pathImage);
  console.log(`Se ha borrado ${image}`);

  return true;
});

//
// guardar videos
//

ipcMain.handle("saveVideo", (event, pathVideo, name) => {
  const pathUser = app.getPath("userData");
  const pathVideos = path.join(pathUser, "videos");
  const pathVid = path.join(pathVideos, name);

  if (!fs.existsSync(pathUser)) fs.mkdirSync(pathUser, { recursive: true });
  if (!fs.existsSync(pathVideos)) fs.mkdirSync(pathVideos, { recursive: true });

  const cipher = crypto.createCipheriv("aes-256-cbc", ENCRYPTION_KEY, IV);
  const encrypted = Buffer.concat([cipher.update(pathVideo), cipher.final()]);

  // mejorar usando async
  fs.writeFileSync(pathVid, encrypted);
  console.log(`video creado en ${pathVid}`);
});

//
// retornar videos
//

ipcMain.handle("getVideo", (event, fileName) => {
  const pathVideos = path.join(app.getPath("userData"), "videos");
  const filePath = path.join(pathVideos, fileName);

  if (!fs.existsSync(filePath)) return null; // <- si no existe, devuelve null

  const encrypted = fs.readFileSync(filePath);

  const decipher = crypto.createDecipheriv("aes-256-cbc", ENCRYPTION_KEY, IV);
  const decrypted = Buffer.concat([
    decipher.update(encrypted),
    decipher.final(),
  ]);

  const ext = path.extname(fileName).slice(1);
  return `data:video/${ext};base64,${decrypted.toString("base64")}`;
});

//
// retornar lista de videos
//

ipcMain.handle("getVideoList", () => {
  const pathVideos = path.join(app.getPath("userData"), "videos");
  if (!fs.existsSync(pathVideos)) return [];

  const files = fs.readdirSync(pathVideos);
  return files.map((file) => ({
    name: file,
    path: path.join(pathVideos, file),
  }));
});

//
// borrar videos
//

ipcMain.handle("deleteVid", (event, video) => {
  const pathVideo = path.join(
    app.getPath("appData"),
    "Hidden Drive",
    "videos",
    video,
  );

  fs.unlinkSync(pathVideo);
  console.log(`Se ha borrado ${video}`);

  return true;
});

//
// guardar tareas en json
//

ipcMain.handle("addTask", (event, task) => {
  const pathTasks = path.join(app.getPath("userData"), "tasks");
  if (!fs.existsSync(pathTasks)) fs.mkdirSync(pathTasks, { recursive: true });
  const pathTaskList = path.join(pathTasks, "tasks.json");

  if (!fs.existsSync(pathTaskList)) fs.writeFileSync(pathTaskList, "[]");

  const content = fs.readFileSync(pathTaskList, "utf-8");
  const tasksObj = JSON.parse(content);
  tasksObj.push(task);
  const tasksJson = JSON.stringify(tasksObj);

  fs.writeFileSync(pathTaskList, tasksJson);
});

//
// retornar lista de tareas en objeto js
//

ipcMain.handle("showTasks", (event) => {
  const pathTasks = path.join(app.getPath("userData"), "tasks");
  const pathTaskList = path.join(pathTasks, "tasks.json");

  if (!fs.existsSync(pathTasks)) fs.mkdir(pathTasks, { recursive: true });
  if (!fs.existsSync(pathTaskList)) fs.writeFileSync(pathTaskList, "[]");

  const tasksJSON = fs.readFileSync(pathTaskList, "utf-8");
  const taskObj = JSON.parse(tasksJSON);

  return taskObj;
});
