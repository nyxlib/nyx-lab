<script setup>
/*--------------------------------------------------------------------------------------------------------------------*/

import * as marked from 'marked';

// noinspection NpmUsedModulesInstalled
import licenseMD from '@/assets/license.md?raw';

/*--------------------------------------------------------------------------------------------------------------------*/
/* CONSTANTS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const licenseHTML = marked.marked(licenseMD)
                          .replaceAll('<a ', '<a target="_blank" rel="noopener noreferrer" ')
                          .replaceAll(/<h([1-6])>/g, (_, p1) => `<h${Math.min(Number.parseInt(p1, 10) + 1, 6)}>`)
                          .replaceAll(/<\/h([1-6])>/g, (_, p1) => `</h${Math.min(Number.parseInt(p1, 10) + 1, 6)}>`)
;

/*--------------------------------------------------------------------------------------------------------------------*/
</script>

<template>

    <!-- *********************************************************************************************************** -->

    <div class="overflow-x-hidden overflow-y-auto h-100 w-100 p-4">

        <div class="row g-5">

            <div class="lg:col-6 d-flex flex-column gap-5">

                <!-- *********************************************************************************************** -->

                <div class="card shadow-sm">
                    <div class="card-header d-block">
                        <i class="bi bi-stars"></i> Nyx Lab
                    </div>
                    <div class="card-body">

                        <div class="text-center fg-primary">

                            <svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" fill="currentColor" viewBox="0 0 16 16">
                                <path d="m16 15.5c0 0.27615-0.22386 0.50002-0.50002 0.50002h-3.0001c-0.66652-1.64e-4 -0.66652-1.0002 0-1h2.5001v-2.5001c4.9e-4 -0.6662 1.0005-0.6662 1 0z" /><path d="m16 0.50002c0-0.27615-0.22386-0.50002-0.50002-0.50002h-3.0001c-0.66652 1.6328e-4 -0.66652 1.0002 0 1h2.5001v2.5001c4.9e-4 0.6662 1.0005 0.6662 1 0z" /><path d="m1.7984e-7 15.5c0 0.27615 0.22386 0.50002 0.50002 0.50002h3.0001c0.66652-1.63e-4 0.66652-1.0002 0-1h-2.5001v-2.5001c-4.8972e-4 -0.6662-1.0005-0.6662-1 0z" /><path d="m1.7984e-7 0.50002c0-0.27615 0.22386-0.50002 0.50002-0.50002h3.0001c0.66652 1.6328e-4 0.66652 1.0002 0 1h-2.5001v2.5001c-4.8972e-4 0.6662-1.0005 0.6662-1 0z" /><path d="m8.0273 3c0.13476 0.0095135 0.26484 0.091406 0.31641 0.24609l0.64453 1.9375c0.28785 0.86331 0.96661 1.5407 1.8301 1.8281l1.9355 0.64453c0.33 0.11 0.33 0.57555 0 0.68555l-1.9375 0.64648c-0.86331 0.28785-1.5407 0.96465-1.8281 1.8281l-0.64453 1.9355c-0.047321 0.14419-0.16278 0.22743-0.28711 0.24609a8 5 0 0 0 7.9434-4.998 8 5 0 0 0-7.9727-5zm-0.082031 0.0019531a8 5 0 0 0-7.9453 4.998 8 5 0 0 0 7.9453 4.998c-0.12433-0.01866-0.23979-0.10191-0.28711-0.24609l-0.64648-1.9355c-0.28764-0.86309-0.96503-1.5405-1.8281-1.8281l-1.9355-0.64648c-0.33124-0.10871-0.33124-0.57684 0-0.68555l1.9355-0.64453c0.86309-0.28764 1.5405-0.96503 1.8281-1.8281l0.64648-1.9375c0.047882-0.14365 0.16304-0.22555 0.28711-0.24414zm3.3047 1.248c0.028794 0 0.057362 0.015835 0.068359 0.048828l0.12891 0.38867c0.05756 0.17263 0.19257 0.30777 0.36523 0.36523l0.38867 0.12891c0.06599 0.021996 0.06599 0.11472 0 0.13672l-0.38867 0.12891c-0.17263 0.057559-0.30777 0.19257-0.36523 0.36523l-0.12891 0.38867c-0.02174 0.066235-0.11498 0.066235-0.13672 0l-0.12891-0.38867c-0.057518-0.17259-0.19265-0.30772-0.36523-0.36523l-0.38867-0.12891c-0.06624-0.021738-0.06624-0.11498 0-0.13672l0.38867-0.12891c0.17258-0.057518 0.30772-0.19265 0.36523-0.36523l0.12891-0.38867c0.011-0.032993 0.039565-0.048828 0.068359-0.048828z" />
                            </svg>

                        </div>

                        <p>Website: <a href="https://nyxlib.org/" target="_blank">https://nyxlib.org/</a></p>

                        <p>Repositories: <a href="https://github.com/nyxlib/" target="_blank">https://github.com/nyxlib/</a></p>

                        <p>Author: Jérôme ODIER &lt;<a href="mailto:jerome.odier@lpsc.in2p3.fr">jerome.odier@lpsc.in2p3.fr</a>&gt;</p>

                    </div>
                </div>

                <!-- *********************************************************************************************** -->

                <div class="card shadow-sm">
                    <div class="card-header d-block">
                        <i class="bi bi-lightning-charge"></i> Powered by
                    </div>
                    <div class="card-body">
                        <div class="row g-5">

                            <div class="col-12 sm:col-4 text-center">
                                <a href="https://lpsc.in2p3.fr/" target="_blank" rel="noopener">
                                    <img class="logo-on-light img-fluid" src="@/assets/logo_lpsc.svg" alt="LPSC" style="max-height: 65px;" />
                                    <img class="logo-on-dark img-fluid" src="@/assets/logo_lpsc_dark.svg" alt="LPSC" style="max-height: 65px;" />
                                </a>
                            </div>

                            <div class="col-12 sm:col-4 text-center">
                                <a href="https://www.in2p3.cnrs.fr/" target="_blank" rel="noopener">
                                    <img class="logo-on-light img-fluid" src="@/assets/logo_in2p3.svg" alt="IN2P3" style="max-height: 65px;" />
                                    <img class="logo-on-dark img-fluid" src="@/assets/logo_in2p3_dark.svg" alt="IN2P3" style="max-height: 65px;" />
                                </a>
                            </div>

                            <div class="col-12 sm:col-4 text-center">
                                <a href="https://www.univ-grenoble-alpes.fr/" target="_blank" rel="noopener">
                                    <img class="logo-on-light img-fluid" src="@/assets/logo_uga.svg" alt="UGA" style="max-height: 65px;" />
                                    <img class="logo-on-dark img-fluid" src="@/assets/logo_uga_dark.svg" alt="UGA" style="max-height: 65px;" />
                                </a>
                            </div>

                        </div>
                    </div>
                </div>

                <!-- *********************************************************************************************** -->

            </div>
            <div class="lg:col-6 d-flex flex-column gap-5">

                <!-- *********************************************************************************************** -->

                <div class="card shadow-sm">
                    <div class="card-header d-block">
                        <i class="bi bi-bank"></i> License
                    </div>
                    <div class="card-body">

                        <div class="overflow-y-scroll" style="height: 650px;" v-html="licenseHTML"></div>

                    </div>
                </div>

                <!-- *********************************************************************************************** -->

            </div>

        </div>

    </div>

    <!-- *********************************************************************************************************** -->

</template>

<style scoped>
/*--------------------------------------------------------------------------------------------------------------------*/

.logo-on-dark,
.logo-on-light {
    display: none;
}

/*--------------------------------------------------------------------------------------------------------------------*/

[data-bs-theme="dark"] .logo-on-dark {
    display: inline-block;
}

[data-bs-theme="light"] .logo-on-light {
    display: inline-block;
}

/*--------------------------------------------------------------------------------------------------------------------*/
</style>
