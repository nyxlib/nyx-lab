<script>
/*--------------------------------------------------------------------------------------------------------------------*/

import icons from '@/assets/icons.json';

/*--------------------------------------------------------------------------------------------------------------------*/
/* CONSTANTS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const MAX_RESULTS = 50;

const ICON_GROUPS = Object.groupBy(Object.keys(icons).sort(), (name) => name.split('-')[0]);

/*--------------------------------------------------------------------------------------------------------------------*/
/* FUNCTIONS                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const findIcons = (query) => {

    /*----------------------------------------------------------------------------------------------------------------*/

    const group = ICON_GROUPS[query.split('-')[0]];

    const groups = (group) ? [group] : Object.values(ICON_GROUPS);

    const matches = groups.map((names) => query ? names.filter((name) => name.includes(query)) : names);

    /*----------------------------------------------------------------------------------------------------------------*/

    let count = 0;

    const options = new Array(MAX_RESULTS);

    for(let i = 0; i <= MAX_RESULTS; i++)
    {
        for(const names of matches)
        {
            if(names[i])
            {
                if(count < MAX_RESULTS)
                {
                    options[count++] = names[i];
                }
                else
                {
                    return {options, truncated: true};
                }
            }
        }
    }

    return {options, truncated: false};

    /*----------------------------------------------------------------------------------------------------------------*/
};

/*--------------------------------------------------------------------------------------------------------------------*/
</script>

<script setup>
/*--------------------------------------------------------------------------------------------------------------------*/

import {ref, computed, shallowRef, onMounted, onUpdated, onBeforeUnmount} from 'vue';

import {Combobox} from 'bootstrap';

/*--------------------------------------------------------------------------------------------------------------------*/
/* VARIABLES                                                                                                          */
/*--------------------------------------------------------------------------------------------------------------------*/

const props = defineProps({
    modelValue: {
        type: String,
        default: null,
    },
});

/*--------------------------------------------------------------------------------------------------------------------*/

const emit = defineEmits(['update:modelValue']);

/*--------------------------------------------------------------------------------------------------------------------*/

const state = shallowRef({
    options: [],
    truncated: false,
});

/*--------------------------------------------------------------------------------------------------------------------*/

const pickerEl = ref(null);
const menuEl = ref(null);

/*--------------------------------------------------------------------------------------------------------------------*/

let comboboxInstance = null;

/*--------------------------------------------------------------------------------------------------------------------*/
/* COMPUTED                                                                                                           */
/*--------------------------------------------------------------------------------------------------------------------*/

const hiddenSelection = computed(() => state.value.options.includes(props.modelValue) ? null : props.modelValue);

/*--------------------------------------------------------------------------------------------------------------------*/
/* EVENTS                                                                                                             */
/*--------------------------------------------------------------------------------------------------------------------*/

const onSearch = (value = '') => {

    const query = typeof value === 'string' ? value.trim().toLowerCase() : '';

    state.value = findIcons(query);

    menuEl.value.scrollTop = 0;
};

/*--------------------------------------------------------------------------------------------------------------------*/

const onChange = (e) => {

    emit('update:modelValue', e.value || null);
};

/*--------------------------------------------------------------------------------------------------------------------*/
/* INITIALIZATION                                                                                                     */
/*--------------------------------------------------------------------------------------------------------------------*/

onMounted(() => {

    comboboxInstance = Combobox.getOrCreateInstance(pickerEl.value);
});

/*--------------------------------------------------------------------------------------------------------------------*/

onUpdated(() => {

    comboboxInstance?.update();
});

/*--------------------------------------------------------------------------------------------------------------------*/

onBeforeUnmount(() => {

    comboboxInstance?.dispose();
});

/*--------------------------------------------------------------------------------------------------------------------*/
</script>

<template>

    <!-- *********************************************************************************************************** -->

    <div class="input-group" v-on="{'show.bs.combobox': onSearch, 'change.bs.combobox': onChange}">

        <!-- ******************************************************************************************************* -->

        <button class="form-control form-control-sm combobox-toggle" type="button" data-bs-toggle="combobox" data-bs-search="true" data-bs-strategy="fixed" ref="pickerEl">
            <span class="form-adorn form-adorn-icon" v-html="icons[props.modelValue]" v-if="icons[props.modelValue]"></span>
            <span class="combobox-value"></span>
            <i class="bi bi-chevron-down combobox-caret"></i>
        </button>

        <!-- ******************************************************************************************************* -->

        <div class="menu" ref="menuEl">

            <div class="combobox-search" @input.capture.stop="onSearch($event.target.value)">
                <input class="form-control form-control-sm combobox-search-input" type="search" placeholder="Search icons" autocomplete="off" />
                <div class="small text-center" v-if="state.truncated">First {{ MAX_RESULTS }} icons. Refine your search.</div>
            </div>

            <span :class="['menu-item', 'd-none', {selected: hiddenSelection}]" :data-bs-value="hiddenSelection">
                {{ hiddenSelection }}
            </span>

            <button :class="['menu-item', {'d-none': !name, selected: name === props.modelValue}]" type="button" :data-bs-value="name" v-for="(name, index) in state.options" :key="index">
                <span class="form-adorn form-adorn-icon" v-html="icons[name]"></span>
                {{ name }}
            </button>

            <div class="combobox-no-results" v-if="!state.options[0]">
                No results found
            </div>

        </div>

        <!-- ******************************************************************************************************* -->

        <button class="input-group-btn btn-sm btn-icon btn-outline theme-secondary" type="button" @click="comboboxInstance.clear()" v-if="props.modelValue">
            <i class="bi bi-x-lg"></i>
        </button>

        <!-- ******************************************************************************************************* -->

    </div>

    <!-- *********************************************************************************************************** -->

</template>
