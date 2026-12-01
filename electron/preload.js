const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  login: (user, password) => ipcRenderer.invoke("login", user, password),
});

contextBridge.exposeInMainWorld("save", {
  save: (image, fileName) => ipcRenderer.invoke("saveImage", image, fileName),
});

contextBridge.exposeInMainWorld("electronAPI", {
  login: (user, password) => ipcRenderer.invoke("login", user, password),
  selectFile: () => ipcRenderer.invoke("dialog:openFile"),
  saveImage: (srcPath, fileName) =>
    ipcRenderer.invoke("saveImage", srcPath, fileName),
  getSavedImages: () => ipcRenderer.invoke("getSavedImages"),
  deleteImage: (image) => ipcRenderer.invoke("deleteImg", image),
});

contextBridge.exposeInMainWorld("sVideo", {
  saveVideo: async (pathVideo, name) => {
    const arrayBuffer = await pathVideo.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    await ipcRenderer.invoke("saveVideo", buffer, name);
  },
  getVideoList: () => ipcRenderer.invoke("getVideoList"),
  getVideo: (name) => ipcRenderer.invoke("getVideo", name),
  deleteVideo: (video) => ipcRenderer.invoke("deleteVid", video),
});

contextBridge.exposeInMainWorld("Tasks", {
  saveTask: (task) => ipcRenderer.invoke("addTask", task),
  showTasks: () => ipcRenderer.invoke("showTasks"),
});
