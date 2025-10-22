const { contextBridge, ipcRenderer } = require("electron");

const nativeAPI = ["getNodeVersion"];
const apis = nativeAPI.reduce(
  (prev, curr) => ({ ...prev, [curr]: () => ipcRenderer.invoke(curr) }),
  {}
);

contextBridge.exposeInMainWorld("nativeAPI", apis);
