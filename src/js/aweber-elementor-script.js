var shortcodes = [];

function update_message(panel, message) {
    panel.$el.find('.elementor-control-important_note')
            .find('.elementor-control-raw-html').html(message);
}

function load_select_option(panel, data, cls, key, val) {
    for (let i =0; i < data.length; i++) {
        panel.$el.find(cls +' select')
                .append(jQuery("<option></option>")
                        .attr("value", data[i][key]).text(data[i][val]));
    }
}

function load_signup_dropdown(panel, selected_list_id) {
	if(selected_list_id == 0) {
		panel.$el.find('.elementor-control-aweber_form select')
                .append(jQuery("<option></option>")
                        .attr("value", 0)
                        .text('Please select sign Up form & Split Tests'));
    }

    let list = shortcodes.filter(obj => obj.list_id == selected_list_id);
    if (list.length) {
        load_select_option(panel, list[0].options, 
            '.elementor-control-aweber_form', 'value', 'name')
    } else {
        panel.$el.find('.elementor-control-aweber_form select')
                .append(jQuery("<option></option>")
                        .attr("value", 0).text('No signup form found'));
    }
}

function attach_signup_form(panel, model, shortcodes) {
    let settings = model.get('settings');
    panel.$el.find('.elementor-control-important_note').hide();

    load_select_option(panel, shortcodes, '.elementor-control-aweber_list',
                 'list_id', 'list_name')
    if ('aweber_list' in settings.attributes) {
        panel.$el.find('.elementor-control-aweber_list select')
                .val(settings.attributes['aweber_list']);

        load_signup_dropdown(panel, settings.attributes['aweber_list']);
        if ('aweber_form' in settings.attributes) {
            let webform_val = 0;
            if (settings.attributes['aweber_form'].includes(settings.attributes['aweber_list'])) {
                webform_val = settings.attributes['aweber_form'];
            }
            panel.$el.find('.elementor-control-aweber_form select').val(webform_val);
        }
    }

    panel.$el.find('.elementor-control-aweber_list select').change(function(){
        panel.$el.find('.elementor-control-aweber_form select').empty();
        panel.$el.find('.elementor-control-aweber_form select').val(0);
        load_signup_dropdown(panel, jQuery(this).val());
    });

    panel.$el.find('.elementor-control-aweber_form select').change(function(){
        // Remove the scripts loaded for the forms, so that the next time same form is selected it should load. 
        jQuery('script').each(function () {
            let $this = jQuery(this);
            let script_id = jQuery(this).attr('id');
            if (typeof script_id !== 'undefined' &&
                    script_id.includes('aweber-wjs')) {
                $this.remove();
            }
        });
    });
}

function parse_aweber_shortcodes(result) {
    shortcodes.push({
        list_id: 0,
        list_name: 'Please select list',
        options: []
    });

    let options = [];
    options.push({
        'name': 'Please select sign Up form & Split Tests',
        'value': 0
    })
    let currentListId = result.short_codes[0].list_id;
    let currentListName = result.short_codes[0].list_name;
    for(let i=0; i < result.short_codes.length; i++) {
        if (currentListId != result.short_codes[i].list_id) {
            shortcodes.push({
                list_id: currentListId,
                list_name: currentListName,
                options: options
            });
            options = [];
            options.push({
                'name': 'Please select signup form',
                'value': 0
            })
            currentListId = result.short_codes[i].list_id;
            currentListName = result.short_codes[i].list_name;
        }
        option_name = 'Form - ' + result.short_codes[i].text;
        if(result.short_codes[i].value.includes('split_tests')) {
            option_name = 'Split - ' + result.short_codes[i].text;
        }
        options.push({
            'name': option_name,
            'value': result.short_codes[i].value
        });
    }
    if (options.length > 0) {
        shortcodes.push({
            'list_id': currentListId,
            'list_name': currentListName,
            'options': options
        });
    }
}

function init_aweber_elements(panel, model, view) {
    if (panel.$el.find('.elementor-control-aweber_connection_closed_message').length) {
        return;
    }

    var settings = model.get('settings');
    if (shortcodes.length) {
        attach_signup_form(panel, model, shortcodes);
    } else {
        panel.$el.find('.elementor-control-aweber_list').hide();
        panel.$el.find('.elementor-control-aweber_form').hide();

        jQuery.getJSON(php_vars.ajax_url + '?action=get_aweber_webform_shortcodes', function(result){
            if (result.status == 'error') {
                message = result.message;
                if (result.message.includes('reconnect')) {
                    message = '<p style="text-align: center">' + result.message + '<br>\
                    <br><a href="' + php_vars.plugin_connect_url + '">Go to Plugin</a></p>';
                }
                update_message(panel, message);
            } else {
                parse_aweber_shortcodes(result);

                panel.$el.find('.elementor-control-aweber_list').show();
                panel.$el.find('.elementor-control-aweber_form').show();

                attach_signup_form(panel, model, shortcodes);
            }
        }).fail(function(data){
            update_message(panel, 'An unexpected error occured. \
                Please check your internet connection and try again');
        });
    }
}

jQuery( window ).on( 'elementor/frontend/init', () => {
    if (typeof elementor !== 'undefined') {
        elementor.hooks.addAction( 'panel/open_editor/widget/aweber', function(panel, model, view) {
            panel.$el.find('.elementor-tab-control-content a').click(function() {
                setTimeout(function(){
                    init_aweber_elements(panel, model, view);
                }, 200);
            });

            init_aweber_elements(panel, model, view);
        });
    }
});