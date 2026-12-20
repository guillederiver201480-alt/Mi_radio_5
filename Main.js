const {app, BrowserWindow} = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({width:1600, height:900, autoHideMenuBar:true});
  win.maximize();
  win.loadFile('radio5.html');
});
