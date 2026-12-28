#!/usr/bin/env node

/*--------------------------------------------------------------------------------------------------------------------*/

import fs from 'fs';

import os from 'os';

import path from 'path';

import {spawn, spawnSync, execFileSync} from 'child_process';

/*--------------------------------------------------------------------------------------------------------------------*/
/* CONSTANTS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const AVD = process.argv[2] || 'Nyx_Tablet_API_35';

const APK = './src-tauri/gen/android/app/build/outputs/apk/universal/debug/app-universal-debug.apk';

/*--------------------------------------------------------------------------------------------------------------------*/

const SDK = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT || path.join(os.homedir(), 'Android', 'Sdk');

const ADB = tool('platform-tools', 'adb');

const EMULATOR = tool('emulator', 'emulator');

/*--------------------------------------------------------------------------------------------------------------------*/

const DEADLINE = Date.now() + 120000;

/*--------------------------------------------------------------------------------------------------------------------*/
/* HELPERS                                                                                                            */
/*--------------------------------------------------------------------------------------------------------------------*/

function tool(directory, name)
{
    const file = path.join(SDK, directory, name + (process.platform === 'win32' ? '.exe' : ''));

    return fs.existsSync(file) ? file : name;
}

/*--------------------------------------------------------------------------------------------------------------------*/

function query(serial, ...args)
{
    const result = spawnSync(ADB, ['-s', serial, ...args], {encoding: 'utf8', timeout: 5000});

    return result.status === 0 ? result.stdout.split(/\r?\n/)[0] : '';
}

/*--------------------------------------------------------------------------------------------------------------------*/
/* DEPLOY                                                                                                             */
/*--------------------------------------------------------------------------------------------------------------------*/

function deploy(start = false)
{
    /*----------------------------------------------------------------------------------------------------------------*/

    const devices = execFileSync(ADB, ['devices'], {encoding: 'utf8'}).match(/^emulator-\d+\b/gm) || [];

    const serial = devices.find((device) => query(device, 'emu', 'avd', 'name') === AVD);

    /*----------------------------------------------------------------------------------------------------------------*/

    /**/ if(serial)
    {
        if(query(serial, 'shell', 'getprop', 'sys.boot_completed') === '1')
        {
            return execFileSync(ADB, ['-s', serial, 'install', '-r', APK], {stdio: 'inherit'});
        }
    }
    else if(start)
    {
        const avds = execFileSync(EMULATOR, ['-list-avds'], {encoding: 'utf8'}).split(/\r?\n/);

        if(!avds.includes(AVD))
        {
            throw new Error('Unknown Android virtual device: ' + AVD);
        }

        console.log('Starting', AVD);

        spawn(EMULATOR, ['-avd', AVD], {detached: true, stdio: 'ignore'}).unref();
    }

    /*----------------------------------------------------------------------------------------------------------------*/

    if(Date.now() > DEADLINE)
    {
        throw new Error('Android emulator startup timed out');
    }

    setTimeout(deploy, 1000);

    /*----------------------------------------------------------------------------------------------------------------*/
}

/*--------------------------------------------------------------------------------------------------------------------*/
/* INITIALIZATION                                                                                                     */
/*--------------------------------------------------------------------------------------------------------------------*/

if(!fs.existsSync(APK))
{
    throw new Error('Missing APK: ' + APK);
}

deploy(true);

/*--------------------------------------------------------------------------------------------------------------------*/
