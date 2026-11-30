<script setup>
/*--------------------------------------------------------------------------------------------------------------------*/

import {ref, onMounted, onBeforeUnmount} from 'vue';

import {Drawer} from 'bootstrap';

/*--------------------------------------------------------------------------------------------------------------------*/
/* VARIABLES                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const props = defineProps({
    widgets: {
        type: Object,
        required: true,
    },
});

/*--------------------------------------------------------------------------------------------------------------------*/

const canvasEl = ref(null);

let canvasInstance = null;

/*--------------------------------------------------------------------------------------------------------------------*/
/* FUNCTIONS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const show = () => {

    canvasInstance?.show();
};

/*--------------------------------------------------------------------------------------------------------------------*/

const hide = () => {

    canvasInstance?.hide();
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

    canvasInstance = Drawer.getOrCreateInstance(canvasEl.value);
});

/*--------------------------------------------------------------------------------------------------------------------*/

onBeforeUnmount(() => {

    canvasInstance.dispose();
});

/*--------------------------------------------------------------------------------------------------------------------*/
</script>

<template>

    <!-- *********************************************************************************************************** -->

    <teleport to="body">

        <dialog class="drawer drawer-end" ref="canvasEl">
            <div class="drawer-header">
                <h5 class="drawer-title">
                    <i class="bi bi-list"></i>
                </h5>
                <button type="button" class="btn-close" data-bs-dismiss="drawer"></button>
            </div>
            <div class="drawer-body">

                <!-- *********************************************************************************************** -->

                <div class="list-group">
                    <template v-for="(widget, index1) in widgets" :key="widget.id">

                        <!-- *************************************************************************************** -->

                        <div class="list-group-item" v-if="['variable', 'stream'].includes(widget.mode)">
                            <div class="ms-1 me-auto">
                                <div class="fw-bold">
                                    {{ widget.title || '/' }}
                                </div>
                                <div class="form-field" v-for="index2 in widget.variables1.length" :key="index2">
                                    <div class="switch">
                                        <input type="checkbox" role="switch" :id="`FE664D_${index1}${index2}`" v-model="widget.enabled[widget.variables1[index2 - 1]]">
                                    </div>
                                    <label :for="`FE664D_${index1}${index2}`">
                                        {{ widget.variables1[index2 - 1] }}
                                    </label>
                                </div>
                            </div>
                        </div>

                        <!-- *************************************************************************************** -->

                        <div class="list-group-item" v-if="['scatter2d'].includes(widget.mode)">
                            <div class="ms-1 me-auto">
                                <div class="fw-bold">
                                    {{ widget.title || '/' }}
                                </div>
                                <div class="form-field" v-for="index2 in Math.min(widget.variables1.length, widget.variables2.length)" :key="index2">
                                    <div class="switch">
                                        <input type="checkbox" role="switch" :id="`FE664D_${index1}${index2}`" v-model="widget.enabled[`${widget.variables1[index2 - 1]} / ${widget.variables2[index2 - 1]}`]">
                                    </div>
                                    <label :for="`FE664D_${index1}${index2}`">
                                        {{ widget.variables1[index2 - 1] }} / {{ widget.variables2[index2 - 1] }}
                                    </label>
                                </div>
                            </div>
                        </div>

                        <!-- *************************************************************************************** -->

                        <div class="list-group-item" v-if="['scatter3d'].includes(widget.mode)">
                            <div class="ms-1 me-auto">
                                <div class="fw-bold">
                                    {{ widget.title || '/' }}
                                </div>
                                <div class="form-field" v-for="index2 in Math.min(widget.variables1.length, widget.variables2.length, widget.variables3.length)" :key="index2">
                                    <div class="switch">
                                        <input type="checkbox" role="switch" :id="`FE664D_${index1}${index2}`" v-model="widget.enabled[`${widget.variables1[index2 - 1]} / ${widget.variables2[index2 - 1]} / ${widget.variables3[index2 - 1]}`]">
                                    </div>
                                    <label :for="`FE664D_${index1}${index2}`">
                                        {{ widget.variables1[index2 - 1] }} / {{ widget.variables2[index2 - 1] }} / {{ widget.variables3[index2 - 1] }}
                                    </label>
                                </div>
                            </div>
                        </div>

                        <!-- *************************************************************************************** -->

                    </template>
                </div>

                <!-- *********************************************************************************************** -->

            </div>
        </dialog>

    </teleport>

    <!-- *********************************************************************************************************** -->

</template>
