#!/usr/bin/env node

/*--------------------------------------------------------------------------------------------------------------------*/

import fs from 'fs';
import url from 'url';
import path from 'path';

/*--------------------------------------------------------------------------------------------------------------------*/
/* CONSTANTS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

/*--------------------------------------------------------------------------------------------------------------------*/
/* VARIABLES                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const icons = {};

/*--------------------------------------------------------------------------------------------------------------------*/
/* FUNCTIONS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

function readSVG(inFile, size, prefix)
{
    return new Promise((resolve, reject) => {

        fs.readFile(inFile, 'utf8', (err, data) => {

            if(err)
            {
                reject(err);

                return;
            }

            data = data.replace(/<!-- [^>]+>/g, '').replace(/<class="[^"]+"/g, '').replace(/[ \t]+</g, '<').replace(/>[ \t]+/g, '>');

            if(prefix !== 'lu') {
                resolve(data.replace(/<svg [^>]+>/g, `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 ${size} ${size}">`).replace(/<title>[^<]*<\/title>/, ''));
            }
            else {
                resolve(data.replace(/<svg [^>]+>/g, `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 ${size} ${size}">`).replace(/<title>[^<]*<\/title>/, ''));
            }
        });
    });
}

/*--------------------------------------------------------------------------------------------------------------------*/

function getIcons(icons, prefix, size, inDir, outDir)
{
    return new Promise((resolve) => {

        fs.readdir(inDir, (err, files) => {

            if(err)
            {
                console.error('Error', err);

                return;
            }

            /*--------------------------------------------------------------------------------------------------------*/

            files = files.filter((file) => file.endsWith('.svg'));

            files.sort();

            /*--------------------------------------------------------------------------------------------------------*/

            let i = files.length;

            files.forEach((file) => {

                readSVG(path.join(inDir, file), size, prefix).then((svg) => {

                    icons[path.basename(`${prefix}-${file}`, '.svg')] = svg;

                    if(--i === 0)
                    {
                        resolve();
                    }

                }).catch((e) => {

                    console.error(e);

                    if(--i === 0)
                    {
                        resolve();
                    }
                });
            });

            /*--------------------------------------------------------------------------------------------------------*/
        });
    });
}

/*--------------------------------------------------------------------------------------------------------------------*/
/* INITIALIZATION                                                                                                     */
/*--------------------------------------------------------------------------------------------------------------------*/

getIcons(
    icons,
    'bi', 16,
    path.join(__dirname, 'node_modules', 'bootstrap-icons', 'icons'),
    path.join(__dirname, 'public', 'icons'),
).then(() => {

    getIcons(
        icons,
        'si', 24,
        path.join(__dirname, 'node_modules', 'simple-icons', 'icons'),
        path.join(__dirname, 'public', 'icons'),
    ).then(() => {

        getIcons(
            icons,
            'lu', 24,
            path.join(__dirname, 'node_modules', 'lucide-static', 'icons'),
            path.join(__dirname, 'public', 'icons'),
        ).then(() => {

            fs.writeFile(path.join(__dirname, 'src', 'assets', 'icons.json'), JSON.stringify(icons), 'utf8', (err) => {

                if(err)
                {
                    console.error('Error', err);
                }
            });
        });
    });
});

/*--------------------------------------------------------------------------------------------------------------------*/
