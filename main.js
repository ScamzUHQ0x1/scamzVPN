const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { exec } = require('child_process');
const fs = require('fs');

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 450,
        height: 700,
        frame: false,
        resizable: true,
        backgroundColor: '#0f172a',
        icon: path.join(__dirname, 'assets/icon.ico'),
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    mainWindow.loadFile('index.html');
}

app.whenReady().then(createWindow);

const WG_PATH = 'C:\\Program Files\\WireGuard\\wireguard.exe';
const SPEEDTEST_PATH = app.isPackaged
    ? path.join(process.resourcesPath, 'bin', 'speedtest.exe')
    : path.join(__dirname, 'bin', 'speedtest.exe');

ipcMain.on('window-control', (event, action) => {
    if (!mainWindow) return;
    switch (action) {
        case 'minimize':
            mainWindow.minimize();
            break;
        case 'maximize':
            if (mainWindow.isMaximized()) {
                mainWindow.unmaximize();
            } else {
                mainWindow.maximize();
            }
            break;
        case 'close':
            mainWindow.close();
            break;
    }
});

ipcMain.handle('get-servers', async () => {
    const internalDir = path.join(__dirname, 'configs');
    const userDir = path.join(app.getPath('userData'), 'configs');

    let allFiles = [];

    if (fs.existsSync(internalDir)) {
        const internalFiles = fs.readdirSync(internalDir).filter(f => f.endsWith('.conf'));
        allFiles = internalFiles.map(f => ({
            name: f,
            path: path.join(internalDir, f),
            source: 'internal'
        }));
    }

    if (fs.existsSync(userDir)) {
        const userFiles = fs.readdirSync(userDir).filter(f => f.endsWith('.conf'));
        const userFilesMapped = userFiles.map(f => ({
            name: f,
            path: path.join(userDir, f),
            source: 'user'
        }));
        allFiles = [...allFiles, ...userFilesMapped];
    } else {
        fs.mkdirSync(userDir, { recursive: true });
    }

    return allFiles.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
});

ipcMain.handle('vpn-control', async (event, { action, serverFile, fullPath }) => {
    if (!fs.existsSync(WG_PATH)) {
        throw new Error('WireGuard n\'est pas installé ou wireguard.exe introuvable à ' + WG_PATH);
    }

    const interfaceName = serverFile.replace('.conf', '');

    return new Promise((resolve, reject) => {
        let args;
        if (action === 'connect') {
            args = `/installtunnelservice,\\"${fullPath}\\"`;
        } else {
            args = `/uninstalltunnelservice,${interfaceName}`;
        }

        const cmd = `powershell -Command "Start-Process -Verb RunAs -FilePath '${WG_PATH}' -ArgumentList ${args} -Wait"`;

        exec(cmd, (error, stdout, stderr) => {
            if (error) {
                reject(new Error(stderr || error.message));
                return;
            }
            resolve(true);
        });
    });
});

ipcMain.handle('run-speedtest', async () => {
    return new Promise((resolve, reject) => {
        if (!fs.existsSync(SPEEDTEST_PATH)) {
            reject(new Error(`speedtest.exe introuvable : ${SPEEDTEST_PATH}`));
            return;
        }

        exec(`"${SPEEDTEST_PATH}" --format=json --accept-license --accept-gdpr`, { timeout: 60000 }, (error, stdout) => {
            if (error) {
                reject(new Error(error.message));
                return;
            }
            try {
                resolve(JSON.parse(stdout));
            } catch (e) {
                reject(new Error('Réponse speedtest invalide'));
            }
        });
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});