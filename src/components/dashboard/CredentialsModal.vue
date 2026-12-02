<script setup>
/*--------------------------------------------------------------------------------------------------------------------*/

import {ref, reactive, onMounted, onBeforeUnmount} from 'vue';

import {Dialog} from 'bootstrap';

/*--------------------------------------------------------------------------------------------------------------------*/

import useConfigStore from '@/stores/config';

/*--------------------------------------------------------------------------------------------------------------------*/
/* VARIABLES                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const configStore = useConfigStore();

/*--------------------------------------------------------------------------------------------------------------------*/

const emit = defineEmits(['connect']);

/*--------------------------------------------------------------------------------------------------------------------*/

const state = reactive({
    username: '',
    password: '',
});

/*--------------------------------------------------------------------------------------------------------------------*/

const modalEl = ref(null);

let modalInstance = null;

/*--------------------------------------------------------------------------------------------------------------------*/
/* FUNCTIONS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const show = () => {

    state.username = '';
    state.password = '';

    modalInstance?.show();
};

/*--------------------------------------------------------------------------------------------------------------------*/

const hide = () => {

    state.username = '';
    state.password = '';

    modalInstance?.hide();
};

/*--------------------------------------------------------------------------------------------------------------------*/

const submit = () => {

    /*----------------------------------------------------------------------------------------------------------------*/

    emit('connect', {
        username: !configStore.globals.askMQTTUsername ? configStore.globals.mqttUsername : state.username,
        password: !configStore.globals.askMQTTPassword ? configStore.globals.mqttPassword : state.password,
    });

    /*----------------------------------------------------------------------------------------------------------------*/

    hide();

    /*----------------------------------------------------------------------------------------------------------------*/
};

/*--------------------------------------------------------------------------------------------------------------------*/

defineExpose({
    show,
    hide,
});

/*--------------------------------------------------------------------------------------------------------------------*/
/* INITIALIZATION                                                                                                     */
/*--------------------------------------------------------------------------------------------------------------------*/

onMounted(() => {

    modalInstance = Dialog.getOrCreateInstance(modalEl.value);
});

/*--------------------------------------------------------------------------------------------------------------------*/

onBeforeUnmount(() => {

    modalInstance?.dispose();
});

/*--------------------------------------------------------------------------------------------------------------------*/
</script>

<template>

    <!-- *********************************************************************************************************** -->

    <teleport to="body">

        <dialog class="dialog dialog-lg" ref="modalEl">

            <!-- *************************************************************************************************** -->

            <div class="dialog-header px-5 py-3">

                <h5 class="dialog-title">
                    Credentials
                </h5>

                <button type="button" class="btn-close" data-bs-dismiss="dialog"></button>

            </div>

            <!-- *************************************************************************************************** -->

            <form class="dialog-body px-5 py-5" id="B463358E" @submit.prevent="submit">

                <div class="row align-items-start">
                    <div class="lg:col-3 text-center d-none lg:d-block">
                        <svg xmlns="http://www.w3.org/2000/svg" width="135" height="135" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M8 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m0 5.996V14H3s-1 0-1-1 1-4 6-4q.845.002 1.544.107a4.5 4.5 0 0 0-.803.918A11 11 0 0 0 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664zM9 13a1 1 0 0 1 1-1v-1a2 2 0 1 1 4 0v1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1zm3-3a1 1 0 0 0-1 1v1h2v-1a1 1 0 0 0-1-1" />
                        </svg>
                    </div>
                    <div class="lg:col-9 form-group">

                        <div class="form-field" v-if="configStore.globals.askMQTTUsername">
                            <label class="form-label" for="A45F11A0">Username</label>
                            <input class="form-control form-control-sm" type="text" name="mqttUsername" placeholder="Username" autocomplete="username" x-xxxxxxxx-xxxxxx id="A45F11A0" v-model="state.username" />
                        </div>

                        <div class="form-field" v-if="configStore.globals.askMQTTPassword">
                            <label class="form-label" for="A4245C17">Password</label>
                            <input class="form-control form-control-sm" type="password" name="mqttPassword" placeholder="Password" autocomplete="current-password" v-password-toggle id="A4245C17" v-model="state.password" />
                        </div>

                    </div>
                </div>

            </form>

            <!-- *************************************************************************************************** -->

            <div class="dialog-footer px-5 py-3">

                <button class="btn-outline theme-secondary" type="button" data-bs-dismiss="dialog">
                    <i class="bi bi-x-lg"></i> Cancel
                </button>

                <button class="btn-solid theme-success" type="submit" form="B463358E">
                    <i class="bi bi-check-lg"></i> Connect
                </button>

            </div>

            <!-- *************************************************************************************************** -->

        </dialog>

    </teleport>

    <!-- *********************************************************************************************************** -->

</template>
