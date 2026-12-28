/*--------------------------------------------------------------------------------------------------------------------*/

import router from '@/router';

import getRuntime from '@/runtime';

/*--------------------------------------------------------------------------------------------------------------------*/

import addonDefault from '@/components/dashboard/addon/default';

/*--------------------------------------------------------------------------------------------------------------------*/
/* VARIABLES                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const runtime = getRuntime();

/*--------------------------------------------------------------------------------------------------------------------*/

const ADDON_DICT = new Map();

/*--------------------------------------------------------------------------------------------------------------------*/
/* HELPERS                                                                                                            */
/*--------------------------------------------------------------------------------------------------------------------*/

function _getAddons(addons)
{
    return Object.values(addons).filter((x) => x.type === 'addon').sort((x, y) => x.rank - y.rank);
}

/*--------------------------------------------------------------------------------------------------------------------*/

function _load(path)
{
    /*----------------------------------------------------------------------------------------------------------------*/

    path = runtime.resolveAddonUrl(path.trim());

    if(ADDON_DICT.has(path))
    {
        return ADDON_DICT.get(path);
    }

    /*----------------------------------------------------------------------------------------------------------------*/

    const promise = new Promise((resolve, reject) => {

        /*------------------------------------------------------------------------------------------------------------*/

        const resolveAddon = (name, module) => {

            if(module === undefined)
            {
                reject(new Error('Corrupted addon'));
            }
            else
            {
                resolve({
                    path: path,
                    name: name,
                    module: module,
                    initialized: false,
                });
            }
        };

        /*------------------------------------------------------------------------------------------------------------*/

        if(path.endsWith('/default/latest/'))
        {
            resolveAddon('addon_default', addonDefault);

            return;
        }

        /*------------------------------------------------------------------------------------------------------------*/

        const prepare = (file) => runtime.prepareAddonFile(path.replace(/\/?$/, '/') + file).then((url) => `${url}?_=${Date.now()}`);

        /*------------------------------------------------------------------------------------------------------------*/

        prepare('package.json').then((url) => fetch(url)).then((response) => {

            if(!response.ok)
            {
                throw new Error(`HTTP ${response.status}`);
            }

            /*--------------------------------------------------------------------------------------------------------*/

            return response.json();

            /*--------------------------------------------------------------------------------------------------------*/

        }).then(({main, entry}) => {

            if(!main || !entry)
            {
                throw new Error('Missing metadata');
            }

            /*--------------------------------------------------------------------------------------------------------*/

            return prepare(main).then((url) => {

                const script = document.createElement('script');

                script.onload = () => resolveAddon(entry, globalThis[entry]?.default);
                script.onerror = () => reject(new Error(`Failed to load addon script: ${url}`));

                script.src = url;
                script.async = false;

                document.head.appendChild(script);
            });

            /*--------------------------------------------------------------------------------------------------------*/

        }).catch(reject);

        /*------------------------------------------------------------------------------------------------------------*/
    });

    /*----------------------------------------------------------------------------------------------------------------*/

    ADDON_DICT.set(path, promise);

    promise.catch(() => ADDON_DICT.delete(path));

    /*----------------------------------------------------------------------------------------------------------------*/

    return promise;
}

/*--------------------------------------------------------------------------------------------------------------------*/
/* FUNCTIONS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const addonFunctions = (DEFAULT_GLOBALS) => ({

    /*----------------------------------------------------------------------------------------------------------------*/
    /* INITIALIZATION                                                                                                 */
    /*----------------------------------------------------------------------------------------------------------------*/

    initAddon(globals, descr)
    {
        return _load(descr.url).then((addon) => {

            if(!addon.initialized)
            {
                /*----------------------------------------------------------------------------------------------------*/

                const TEMP_GLOBALS = {};

                /*----------------------------------------------------------------------------------------------------*/

                if(addon.module.init !== undefined)
                {
                    if(typeof addon.module.init === 'function')
                    {
                        addon.module.init(TEMP_GLOBALS, this.addon, addon.name);
                    }
                    else
                    {
                        this.console.push(`For addon '${addon.name}', 'init' is defined but is not a function.`);
                    }
                }

                /*----------------------------------------------------------------------------------------------------*/

                for(const key of Object.keys(TEMP_GLOBALS))
                {
                    if(!(key in globals)) globals[key] = TEMP_GLOBALS[key];

                    if(!(key in DEFAULT_GLOBALS)) DEFAULT_GLOBALS[key] = TEMP_GLOBALS[key];
                }

                /*----------------------------------------------------------------------------------------------------*/

                addon.initialized = true;

                descr.started = false;

                /*----------------------------------------------------------------------------------------------------*/
            }

            this.console.push(`Initializing addon '${descr.url}': [OKAY]`);

        }).catch((e) => {

            this.console.push(`Initializing addon '${descr.url}': [ERROR]\n${e}`);
        });
    },

    /*----------------------------------------------------------------------------------------------------------------*/

    initAddons(globals)
    {
        return Promise.allSettled(_getAddons(globals.addons).map((descr) => this.initAddon(globals, descr)));
    },

    /*----------------------------------------------------------------------------------------------------------------*/
    /* START & STOP                                                                                                   */
    /*----------------------------------------------------------------------------------------------------------------*/

    startAddon(descr)
    {
        return _load(descr.url).then((addon) => {

            let e = null;

            if(addon.initialized && !descr.started)
            {
                /*----------------------------------------------------------------------------------------------------*/

                this.confPanels[addon.name] = {descr: descr, addon: addon, panels: []};
                this.appPanels[addon.name] = {descr: descr, addon: addon, panels: []};
                this.controls[addon.name] = {descr: descr, addon: addon, ctrls: []};
                this.functions[addon.name] = {descr: descr, addon: addon, funcs: {}};

                /*----------------------------------------------------------------------------------------------------*/

                try
                {
                    if(addon.module.start !== undefined)
                    {
                        if(typeof addon.module.start === 'function')
                        {
                            addon.module.start(this.addon, addon.name);
                        }
                        else
                        {
                            e = new Error(`For addon '${addon.name}', 'start' is defined but is not a function.`);
                        }
                    }
                }
                catch(error)
                {
                    e = error;
                }

                /*----------------------------------------------------------------------------------------------------*/

                for(const panel of this.appPanels[addon.name]?.panels ?? [])
                {
                    router.addRoute(panel);
                }

                /*----------------------------------------------------------------------------------------------------*/
            }

            if(e === null)
            {
                descr.started = true;
                this.console.push(`Starting addon '${descr.url}': [OKAY]`);
            }
            else
            {
                descr.started = false;
                this.console.push(`Starting addon '${descr.url}': [ERROR]\n${e}`);
            }

        }).catch((e) => {

            descr.started = false;
            this.console.push(`Starting addon '${descr.url}': [ERROR]\n${e}`);
        });
    },

    /*----------------------------------------------------------------------------------------------------------------*/

    stopAddon(descr)
    {
        return _load(descr.url).then((addon) => {

            let e = null;

            if(addon.initialized && descr.started)
            {
                /*----------------------------------------------------------------------------------------------------*/

                for(const panel of this.appPanels[addon.name]?.panels ?? [])
                {
                    router.removeRoute(panel.id);
                }

                /*----------------------------------------------------------------------------------------------------*/

                try
                {
                    if(addon.module.stop !== undefined)
                    {
                        if(typeof addon.module.stop === 'function')
                        {
                            addon.module.stop(this.addon, addon.name);
                        }
                        else
                        {
                            e = new Error(`For addon '${addon.name}', 'stop' is defined but is not a function.`);
                        }
                    }
                }
                catch(error)
                {
                    e = error;
                }

                /*----------------------------------------------------------------------------------------------------*/

                delete this.confPanels[addon.name];
                delete this.appPanels[addon.name];
                delete this.controls[addon.name];
                delete this.functions[addon.name];

                /*----------------------------------------------------------------------------------------------------*/
            }

            /*--------------------------------------------------------------------------------------------------------*/

            if(e === null)
            {
                descr.started = false;
                this.console.push(`Stopping addon '${descr.url}': [OKAY]`);
            }
            else
            {
                descr.started = false;
                this.console.push(`Stopping addon '${descr.url}': [ERROR]\n${e}`);
            }

        }).catch((e) => {

            descr.started = false;
            this.console.push(`Stopping addon '${descr.url}': [ERROR]\n${e}`);
        });
    },

    /*----------------------------------------------------------------------------------------------------------------*/

    startStopAddons(addonDescrs, interfacePanelDescrs, stopAll)
    {
        /*------------------------------------------------------------------------------------------------------------*/

        return Promise.allSettled(_getAddons(addonDescrs).map((descr) => {

            if(descr.enabled && !descr.zombie && !stopAll) {
                return this.startAddon(descr);
            } else {
                return this.stopAddon(descr);
            }

        })).finally(() => this._cleanup(addonDescrs, interfacePanelDescrs));

        /*------------------------------------------------------------------------------------------------------------*/
    },

    /*----------------------------------------------------------------------------------------------------------------*/

    _cleanup(addonDescrs, interfacePanelDescrs)
    {
        /*------------------------------------------------------------------------------------------------------------*/
        /* UNINSTALL ZOMBIE ADDON                                                                                     */
        /*------------------------------------------------------------------------------------------------------------*/

        Object.values(addonDescrs).filter((x) => x.zombie).forEach((descr) => {

            delete addonDescrs[descr.id];
        });

        /*------------------------------------------------------------------------------------------------------------*/
        /* UNINSTALL ZOMBIE INTERFACE PANELS                                                                          */
        /*------------------------------------------------------------------------------------------------------------*/

        Object.values(interfacePanelDescrs).filter((x) => x.zombie).forEach((descr) => {

            delete interfacePanelDescrs[descr.id];
        });

        /*------------------------------------------------------------------------------------------------------------*/
    },

    /*----------------------------------------------------------------------------------------------------------------*/
    /* SANITIZE                                                                                                       */
    /*----------------------------------------------------------------------------------------------------------------*/

    sanitize(globals, stopAll)
    {
        /*------------------------------------------------------------------------------------------------------------*/

        if(Object.prototype.toString.call(globals) === '[object Object]')
        {
            if(Object.prototype.toString.call(globals.addons) === '[object Object]')
            {
                if(stopAll)
                {
                    Object.values(globals.addons).filter((x) => x.type === 'addon').forEach((descr) => {

                        descr.started = false;
                    });
                }
            }
            else
            {
                globals.addons = {};
            }
        }
        else
        {
            globals = {addons: {}};
        }

        /*------------------------------------------------------------------------------------------------------------*/

        globals.addons['94300404-2ea8-11f1-b3cc-83604f9dfd78'] = {
            'id': '94300404-2ea8-11f1-b3cc-83604f9dfd78',
            'rank': -999,
            'type': 'addon',
            'url': 'addon://default/latest/',
            'zombie': false,
            'enabled': true,
            'started': false,
        };

        /*------------------------------------------------------------------------------------------------------------*/

        return globals;
    },

    /*----------------------------------------------------------------------------------------------------------------*/
});

/*--------------------------------------------------------------------------------------------------------------------*/

export default addonFunctions;

/*--------------------------------------------------------------------------------------------------------------------*/
