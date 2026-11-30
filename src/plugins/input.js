/*--------------------------------------------------------------------------------------------------------------------*/

export default {

    install(app)
    {
        /*------------------------------------------------------------------------------------------------------------*/

        app.directive('no-autocomplete', {

            mounted(inputEl)
            {
                inputEl.setAttribute('autocorrect', 'off');
                inputEl.setAttribute('autocomplete', 'off');
                inputEl.setAttribute('autocapitalize', 'off');

                inputEl.setAttribute('spellcheck', 'false');
            }
        });

        /*------------------------------------------------------------------------------------------------------------*/

        app.directive('password-toggle', {

            /*--------------------------------------------------------------------------------------------------------*/

            mounted(inputEl)
            {
                /*----------------------------------------------------------------------------------------------------*/

                const toggleEl = document.createElement('i');

                /*----------------------------------------------------------------------------------------------------*/

                toggleEl.classList.add('bi', 'bi-eye-fill', 'fg-secondary');

                toggleEl.style.cursor = 'pointer';

                /*----------------------------------------------------------------------------------------------------*/

                toggleEl.onclick = () => {

                    if(inputEl.disabled)
                    {
                        return;
                    }

                    /**/ if(inputEl.type !== 'password') {
                        toggleEl.classList.remove('bi-eye-slash-fill');
                        toggleEl.classList.add('bi-eye-fill');
                        inputEl.type = 'password';
                    }
                    else if(inputEl.type !== 'text') {
                        toggleEl.classList.remove('bi-eye-fill');
                        toggleEl.classList.add('bi-eye-slash-fill');
                        inputEl.type = 'text';
                    }
                };

                /*----------------------------------------------------------------------------------------------------*/

                inputEl.parentElement.appendChild(toggleEl);

                inputEl.toggleEl = toggleEl;
                inputEl.type = 'password';

                /*----------------------------------------------------------------------------------------------------*/
            },

            /*--------------------------------------------------------------------------------------------------------*/

            unmounted(inputEl)
            {
                inputEl.toggleEl?.remove();

                delete inputEl.toggleEl;
            }

            /*--------------------------------------------------------------------------------------------------------*/
        });

        /*------------------------------------------------------------------------------------------------------------*/
    }
};

/*--------------------------------------------------------------------------------------------------------------------*/
