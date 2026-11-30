/*--------------------------------------------------------------------------------------------------------------------*/

const createAdorn = (inputEl) => {

    /*----------------------------------------------------------------------------------------------------------------*/

    if(inputEl.parentElement.classList.contains('form-adorn'))
    {
        return null;
    }

    /*----------------------------------------------------------------------------------------------------------------*/

    const adornEl = document.createElement('div');

    adornEl.classList.add('form-control', 'form-adorn');

    ['form-control', 'form-control-sm', 'form-control-lg'].forEach((className) => {

        if(inputEl.classList.contains(className))
        {
            adornEl.classList.add(className);
            inputEl.classList.remove(className);
        }
    });

    /*----------------------------------------------------------------------------------------------------------------*/

    inputEl.classList.add('form-ghost');

    inputEl.before(adornEl);

    /*----------------------------------------------------------------------------------------------------------------*/

    adornEl.appendChild(inputEl);

    /*----------------------------------------------------------------------------------------------------------------*/

    return adornEl;
};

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

                toggleEl.classList.add('bi', 'bi-eye-fill', 'fg-secondary');

                toggleEl.style.cursor = 'pointer';

                /*----------------------------------------------------------------------------------------------------*/

                toggleEl.onclick = () => {

                    if(inputEl.matches(':disabled'))
                    {
                        return;
                    }

                    const showPassword = inputEl.type === 'password';

                    inputEl.type = showPassword ? 'text'
                                                : 'password'
                    ;

                    toggleEl.classList.toggle('bi-eye-fill', !showPassword);
                    toggleEl.classList.toggle('bi-eye-slash-fill', showPassword);
                };

                /*----------------------------------------------------------------------------------------------------*/

                inputEl.adornEl = createAdorn(inputEl);
                inputEl.toggleEl = toggleEl;
                inputEl.type = 'password';

                /*----------------------------------------------------------------------------------------------------*/

                inputEl.parentElement.appendChild(toggleEl);

                /*----------------------------------------------------------------------------------------------------*/
            },

            /*--------------------------------------------------------------------------------------------------------*/

            beforeUnmount(inputEl)
            {
                inputEl.toggleEl?.remove();

                inputEl.adornEl?.replaceWith(inputEl);

                delete inputEl.toggleEl;
                delete inputEl.adornEl;
            }

            /*--------------------------------------------------------------------------------------------------------*/
        });

        /*------------------------------------------------------------------------------------------------------------*/
    }
};

/*--------------------------------------------------------------------------------------------------------------------*/
