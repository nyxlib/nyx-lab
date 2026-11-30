<script setup>
/*--------------------------------------------------------------------------------------------------------------------*/

import {ref, watch} from 'vue';

import draggable from 'vuedraggable';

import * as uuid from 'uuid';

/*--------------------------------------------------------------------------------------------------------------------*/

import useConfigStore from '@/stores/config';

/*--------------------------------------------------------------------------------------------------------------------*/
/* VARIABLES                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const configStore = useConfigStore();

/*--------------------------------------------------------------------------------------------------------------------*/

const props = defineProps({
    enabled: {
        type: Boolean,
        required: true,
    },
    userDashboards: {
        type: Object,
        required: true,
    },
});

/*--------------------------------------------------------------------------------------------------------------------*/

const sortedInterfacePanels = ref([]);

/*--------------------------------------------------------------------------------------------------------------------*/
/* WATCHERS                                                                                                           */
/*--------------------------------------------------------------------------------------------------------------------*/

watch(() => props.userDashboards, () => {

    sortedInterfacePanels.value = Object.values(props.userDashboards).sort((a, b) => a.rank - b.rank);

}, {immediate: true, deep: true});

/*--------------------------------------------------------------------------------------------------------------------*/
/* FUNCTIONS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const onDragEnd = () => {

    for(let i = 0; i < sortedInterfacePanels.value.length; i++)
    {
        const userDashboard = sortedInterfacePanels.value[i];

        props.userDashboards[userDashboard.id].rank = i;
    }
};

/*--------------------------------------------------------------------------------------------------------------------*/

const userDashboardAppend = () => {

    /*----------------------------------------------------------------------------------------------------------------*/

    const id = uuid.v4();

    const rank = Date.now();

    props.userDashboards[id] = {
        id: id,
        rank: rank,
        title: '',
        zombie: false,
        locked: false,
        enabled: false,
    };

    /*----------------------------------------------------------------------------------------------------------------*/
};

/*--------------------------------------------------------------------------------------------------------------------*/

const userDashboardZombie = (userDashboard) => {

    userDashboard.zombie = !userDashboard.zombie;
};

/*--------------------------------------------------------------------------------------------------------------------*/

const userDashboardLocked= (userDashboard) => {

    userDashboard.locked = !userDashboard.locked;
};

/*--------------------------------------------------------------------------------------------------------------------*/

const userDashboardEnabled = (userDashboard) => {

    userDashboard.enabled = !userDashboard.enabled;
};

/*--------------------------------------------------------------------------------------------------------------------*/
</script>

<template>

    <!-- *********************************************************************************************************** -->

    <div class="card">
        <div class="card-header flex-row justify-content-between gap-3">
            <div>
                <i class="bi bi-grid-1x2"></i> Dashboards
                [
                    <button class="btn-xs btn-solid theme-primary me-0" type="button" @click="userDashboardAppend()">
                        <i class="bi bi-plus-lg"></i>
                        Add
                    </button>
                ]
            </div>
            <div>
                <div class="form-field">
                    <div class="switch">
                        <input type="checkbox" role="switch" id="A925CE04" v-model="configStore.globals.showNyxInterfaces">
                    </div>
                    <label for="A925CE04">Show Nyx interfaces</label>
                </div>
                <div class="form-field">
                    <div class="switch">
                        <input type="checkbox" role="switch" id="ABE1DE12" v-model="configStore.globals.showUserInterfaces">
                    </div>
                    <label for="ABE1DE12">Show user dashboards</label>
                </div>
            </div>
        </div>
        <div class="card-body px-5 py-3">

            <!-- *************************************************************************************************** -->

            <div class="table-responsive">
                <table class="table table-sm table-striped">

                    <!-- ******************************************************************************************* -->

                    <thead>
                        <tr>
                            <th class="text-center" style="width: 110px;">
                                Tools
                            </th>
                            <th class="text-center" style="width: auto;">
                                Title
                            </th>
                            <th class="text-center" style="width: 105px;">
                                Locked
                            </th>
                            <th class="text-center" style="width: 105px;">
                                Enabled
                            </th>
                            <th class="text-center" style="width: 060px;">
                                Status
                            </th>
                        </tr>
                    </thead>

                    <!-- ******************************************************************************************* -->

                    <draggable tag="tbody" handle=".drag-handle" item-key="id" v-model="sortedInterfacePanels" @end="onDragEnd">
                        <template #item="{element: userDashboard}">
                            <tr :key="userDashboard.id">
                                <td class="text-center">
                                    <i class="bi bi-list drag-handle" style="cursor: grab;"></i>
                                    <button class="btn-sm btn-link" type="button" @click="userDashboardZombie(userDashboard)">
                                        <i class="bi bi-trash2 fg-danger" v-if="!userDashboard.zombie"></i>
                                        <i class="bi bi-recycle fg-primary" v-if="userDashboard.zombie"></i>
                                    </button>
                                </td>
                                <td class="text-start">
                                    <input :class="['form-control', 'form-control-sm', {'text-decoration-line-through': userDashboard.zombie}]" type="text" v-model="userDashboard.title" />
                                </td>
                                <td class="text-center">
                                    <button :class="['btn-sm', {'btn-solid theme-warning': !userDashboard.zombie && userDashboard.locked, 'btn-outline theme-warning': !userDashboard.zombie && !userDashboard.locked, 'btn-solid theme-secondary': userDashboard.zombie && userDashboard.locked, 'btn-outline theme-secondary': userDashboard.zombie && !userDashboard.locked}]" type="button" @click="userDashboardLocked(userDashboard)">Locked</button>
                                </td>
                                <td class="text-center">
                                    <button :class="['btn-sm', {'btn-solid theme-success': !userDashboard.zombie && userDashboard.enabled, 'btn-outline theme-success': !userDashboard.zombie && !userDashboard.enabled, 'btn-solid theme-secondary': userDashboard.zombie && userDashboard.enabled, 'btn-outline theme-secondary': userDashboard.zombie && !userDashboard.enabled}]" type="button" @click="userDashboardEnabled(userDashboard)">Enabled</button>
                                </td>
                                <td class="text-center">
                                    <i :class="['bi', 'bi-circle-fill', 'btn-sm', 'btn-text', {'fg-success': (enabled && userDashboard.enabled && userDashboard.title), 'fg-secondary': !(enabled && userDashboard.enabled && userDashboard.title)}]"></i>
                                </td>
                            </tr>
                        </template>
                    </draggable>

                    <!-- ******************************************************************************************* -->

                </table>
            </div>

            <!-- *************************************************************************************************** -->

        </div>
    </div>

    <!-- *********************************************************************************************************** -->

</template>
