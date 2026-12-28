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
