<?php
    use AWeberWebFormPluginNamespace as AWeberWebformPluginAlias;
?>
<div class="wrap">
    <h2>AWeber Web Form Options</h2>
    <form name="aweber_forms_import_form" method="post" action="options.php">
        <?php wp_nonce_field('update-options'); ?>
        <input type="hidden" name="aweber_forms_import_hidden" value="Y">
            <?php
                $pluginAdminOptions = get_option($this->adminOptionsName);
                $options = get_option($this->widgetOptionsName);

                settings_fields('AWeberWebformOauth');
                $oauth_removed = get_option('aweber_webform_oauth_removed');
                $oauth_id = get_option('aweber_webform_oauth_id');

                $authorize_success = False;
                $button_value = 'Make Connection';
                $temp_error = null;
                $error = null;

                // Check to see if they removed the connection
                $authorization_removed = False;
                if ($oauth_removed == 'TRUE' || (!empty($_GET['reauth']) && $_GET['reauth'] == True)) {
                    $authorization_removed = True;
                }

                if (get_option('aweber_option_submitted') == 'TRUE') {
                    if (get_option('aweber_comment_checkbox_toggle') == 'ON') {
                        if (get_option('aweber_comment_subscriber_listid') == 'FALSE') {
                            echo $this->messages['no_list_selected'];
                            $error = True;
                        }
                    }

                    if (get_option('aweber_registration_checkbox_toggle') == 'ON') {
                        if (get_option('aweber_register_subscriber_listid') == 'FALSE' && !$error) {
                            echo $this->messages['no_list_selected'];
                            $error = True;
                        }
                    }
                
                    // Update the widgetOptionsName row, Only if the Form is submitted and no error. 
                    if (!$error) {
                        $options['create_subscriber_comment_checkbox'] = get_option('aweber_comment_checkbox_toggle');
                        $options['create_subscriber_registration_checkbox'] = get_option('aweber_registration_checkbox_toggle');
                        $options['aweber_add_analytics_checkbox'] = get_option('aweber_analytics_checkbox_toggle');
                        $options['aweber_register_subscriber_listid'] = get_option('aweber_register_subscriber_listid');
                        $options['aweber_comment_subscriber_listid'] = get_option('aweber_comment_subscriber_listid');
                        $options['aweber_comment_subscriber_tags'] = get_option('aweber_comment_subscriber_tags');
                        $options['aweber_register_subscriber_tags'] = get_option('aweber_register_subscriber_tags');
                            
                        if (get_option('aweber_comment_checkbox_toggle') == 'ON' && strlen(get_option('aweber_comment_subscriber_text')) < 7) {
                            echo $this->messages['signup_text_too_short'];
                        } else if (get_option('aweber_registration_checkbox_toggle') == 'ON' && strlen(get_option('aweber_register_subscriber_text')) < 7) {
                            echo $this->messages['signup_text_too_short'];
                        } else {
                            $options['aweber_comment_subscriber_text']  = get_option('aweber_comment_subscriber_text');
                            $options['aweber_register_subscriber_text'] = get_option('aweber_register_subscriber_text');
                        }
                        update_option($this->widgetOptionsName, $options);
                    }
                    
                    // Update the Form submitted values as False.
                    update_option('aweber_option_submitted', 'FALSE');
                }

                if ($authorization_removed) {
                    $this->deauthorize();
                    $pluginAdminOptions = get_option($this->adminOptionsName);
                    $options = get_option($this->widgetOptionsName);
                    echo '<div id="message" class="updated"><p>Your connection to your AWeber account has been closed.</p></div>';
                    $error = $temp_error = null;
                }
                elseif ($oauth_id and !$pluginAdminOptions['access_secret']) {
                    // Then they just saved a key and didn't remove anything
                    // Check it's validity then save it for later use
                    $error_code  = "";
                    $description = "Authorization code entered was: $oauth_id <br /> Please make sure you entered the complete authorization code and try again.";
                    try {
                        list($consumer_key, $consumer_secret, $access_key, $access_secret) = AWeberWebformPluginAlias\AWeberAPI::getDataFromAweberID($oauth_id);
                    } catch (AWeberWebformPluginAlias\AWeberAPIException $exc) {
                        list($consumer_key, $consumer_secret, $access_key, $access_secret) = null;
                        # make error messages customer friendly.
                        $description = preg_replace('/http.*$/i', '', $exc->getMessage());     # strip labs.aweber.com documentation url from error message
                        $error_code = $exc->status;
                    } catch (AWeberWebformPluginAlias\AWeberOAuthDataMissing $exc) {
                        list($consumer_key, $consumer_secret, $access_key, $access_secret) = null;
                    } catch (AWeberWebformPluginAlias\AWeberException $exc) {
                        list($consumer_key, $consumer_secret, $access_key, $access_secret) = null;
                    }

                    if (!$access_secret) {
                        $error = True;
                        $this->displayCustomErrorMessages($error_code, $description);
                        $this->deauthorize();
                    } else {
                        $pluginAdminOptions = array(
                            'consumer_key' => $consumer_key,
                            'consumer_secret' => $consumer_secret,
                            'access_key' => $access_key,
                            'access_secret' => $access_secret,
                        );
                        update_option($this->adminOptionsName, $pluginAdminOptions);
                    }
                }
                if ($pluginAdminOptions['access_key']) {
                    extract($pluginAdminOptions);
                    $error_ = null;
                    try {
                        $aweber = $this->_get_aweber_api($consumer_key, $consumer_secret);
                        $account = $aweber->getAccount($access_key, $access_secret);
                    } catch (AWeberWebformPluginAlias\AWeberException $e) {
                        $error_ = get_class($e);
                        $error_code  = $e->status;
                        $description = $e->getMessage();
                        if (stripos($description, 'labs.aweber.com') !== false) {
                            $description = preg_replace('/http.*$/i', '', $description);  # strip labs.aweber.com documentation url from error message
                        }
                        $account = null;
                    } catch (AWeberWebformPluginAlias\AWeberAPIException $e){
                        $description = $e->getMessage();
                        $error_code  = $e->status;
                        if (stripos($description, 'labs.aweber.com') !== false) {
                            $description = preg_replace('/http.*$/i', '', $description);  # strip labs.aweber.com documentation url from error message
                        }
                        $account = null;
                    } catch (AWeberWebformPluginAlias\AWeberOAuthDataMissing $e){
                        $account = null;
                    }

                    if (!$account) {
                        $pluginAdminOptions = get_option($this->adminOptionsName);
                        $options = get_option($this->widgetOptionsName);
                        if($error_ != 'AWeberWebFormPluginNamespace\AWeberOAuthException' && $error_ != 'AWeberWebFormPluginNamespace\AWeberOAuthDataMissing') {
                                $this->displayCustomErrorMessages($error_code, $description);
                        } else {
                            $error = True;
                            $this->displayCustomErrorMessages($error_code, $description);
                            $this->deauthorize();
                        }
                    }
                    else {
                        $authorize_success = True;
                        $button_value = 'Remove Connection';

                        /*  Update the Analytics URL in DB - If the user enables the 'Auto Add Analytics javascript' */
                        $options = get_option($this->widgetOptionsName);
                        if ($options['aweber_add_analytics_checkbox'] == 'ON') {
                            $options['aweber_analytics_src'] = $account->analytics_src;
                        } else {
                            $options['aweber_analytics_src'] = null;
                        }
                        update_option($this->widgetOptionsName, $options);
                    }
                }

                if(empty($_GET['updated']) || $error || $temp_error) {
                    ?>
                    <script type="text/javascript">
                        jQuery("#setting-error-settings_updated").hide();
                    </script>
                    <?php
                }
                // Checks to see if the widget is installed
                $aweber_option_name = strtolower($this->widgetOptionsName);
                $installed_widget = false;

                foreach (get_option('sidebars_widgets') as $widget){
                    if (is_array($widget) and in_array($aweber_option_name, $widget)) {
                        $installed_widget = true;
                    }
                }
            ?>
        
        <?php if ($authorize_success) { ?>
            <!-- AWeber Authorization successfull -->
            <p> 
                You've successfully connected to your AWeber account!
                <input type="submit" id="aweber-settings-button" class="button-primary" value="<?php _e($button_value) ?>" />
            </p>

            <!-- Sidebar Settings -->
            <h2> Sidebar Webform Settings </h2>
            <p>
                Go to the <a href="widgets.php">Widgets Page</a> and drag the AWeber Web Form widget into your widget area.
            </p>

            <?php $lists = $account->lists ?>

            <!-- Advanced option settings -->
            <h2>Advanced Options</h2>
            <div class="">
                <div class="" style="float: left">
                    <input type="checkbox" name="aweber_comment_checkbox" id="aweber-create-subscriber-comment-checkbox" 
                        <?php echo ($options['create_subscriber_comment_checkbox'] == 'ON') ? 'checked="checked"' : ''; ?> value="">
                    <label for="aweber-create-subscriber-comment-checkbox">Add Subscribers when visitors leave a comment.</label>

                    <br>

                    <div style="margin-top: 5%"></div>

                    <label style="display: block;">
                        Add Subscriber to:
                    </label>
                    <?php if (!empty($lists)): ?>
                        <select style="display:block;margin-bottom:15px;margin-top:5px" 
                            class="widefat <?php echo $this->widgetOptionsName; ?>-comment-list">
                            <option value="FALSE">Select A List</option>
                            <?php foreach ($lists as $list): ?>
                                <option value="<?php echo $list->id; ?>"
                                    <?php echo ($list->id == $options['aweber_comment_subscriber_listid']) ? ' selected="selected"' : ""; ?>>
                                    <?php echo $list->name; ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    <?php else: ?>
                        <p>This AWeber account does not currently have any lists.</p>
                    <?php endif; ?>

                    <label style="display: block;">
                        Add Tag(s): (separate tags with commas)
                    </label>
                    <input type="text" placeholder="Add Tags" style="width: 100%" id="aweber-comment-subscriber-tags-input" value="<?php echo $options['aweber_comment_subscriber_tags'];?>" />

                    <br><br>

                    <label style="display: block;">
                        Subscription Label:
                    </label>
                    <input type="text" placeholder="Subscription Label" style="width: 100%" id="aweber-comment-subscriber-input" value="<?php echo $options['aweber_comment_subscriber_text'];?>" />
                </div>
                <?php if(wp_is_mobile()): ?>
                    <div class="" style="float: left; margin-top: 10%">
                <?php else:?>
                    <div class="" style="float: left; margin-left: 10%">
                <?php endif; ?>
                    <input type="checkbox" name="aweber_registration_checkbox" id="aweber-create-subscriber-registration-checkbox"
                        <?php echo ($options['create_subscriber_registration_checkbox'] == 'ON') ? 'checked="checked"' : ''; ?> value="">
                    <label for="aweber-create-subscriber-registration-checkbox">Add Subscribers when visitors register for your blog.</label>

                    <br>

                    <div style="margin-top: 5%"></div>

                    <label style="display: block;">
                        Add Subscriber to:
                    </label>
                    <?php if (!empty($lists)): ?>
                        <select style="display:block;margin-bottom:15px;margin-top:5px" 
                            class="widefat <?php echo $this->widgetOptionsName; ?>-register-list">
                            <option value="FALSE">Select A List</option>
                            <?php foreach ($lists as $list): ?>
                                <option value="<?php echo $list->id; ?>"
                                    <?php echo ($list->id == $options['aweber_register_subscriber_listid']) ? ' selected="selected"' : ""; ?>>
                                    <?php echo $list->name; ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    <?php else: ?>
                        <p>This AWeber account does not currently have any lists.</p>
                    <?php endif; ?>

                    <label style="display: block;">
                        Add Tag(s): (separate tags with commas)
                    </label>
                    <input type="text" placeholder="Add Tags" style="width: 100%" id="aweber-register-subscriber-tags-input" value="<?php echo $options['aweber_register_subscriber_tags'];?>" />

                    <br><br>

                    <label style="display: block;">
                        Subscription Label:
                    </label>
                    <input type="text" placeholder="Subscription Label" style="width: 100%" id="aweber-register-subscriber-input" value="<?php echo $options['aweber_register_subscriber_text'];?>" />
                </div>
                <div style="clear: both"></div>
            </div>

            <!-- Auto Add the Analytics JavaScript -->
            <h2> Analytics Event Tracking </h2>
            <p>
                <input type="checkbox" id="aweber-add-analytics-checkbox" <?php echo $options['aweber_add_analytics_checkbox'] == 'ON' ? 'checked' : '' ?> >
                <label for="aweber-add-analytics-checkbox">Automatically add analytics JavaScript file to your website.</label>
            </p>

            <!-- Submit Button -->
            <p class="submit">
                <input type="submit" id="aweber-settings-save-button" class="button-primary" value="<?php _e('Save') ?>" />
            </p>

            <!-- Hidden fields -->

            <!-- Oauth Sattus field -->
            <input type="hidden" id="aweber-settings-hidden-value" name="aweber_webform_oauth_removed" value="TRUE" />

            <!-- Form Submitted status field -->
            <input type="hidden" name="aweber_option_submitted" value="TRUE" />

            <!-- AWeber Register Subscriber LIST ID -->
            <input type="hidden" id="aweber-settings-hidden-register-subscriber-listid" 
                name="aweber_register_subscriber_listid" value="<?php echo $options['aweber_register_subscriber_listid'];?>" />

            <!-- AWeber Register Subscriber LIST ID -->
            <input type="hidden" id="aweber-settings-hidden-comment-subscriber-listid" 
                name="aweber_comment_subscriber_listid" value="<?php echo $options['aweber_comment_subscriber_listid'];?>" />

            <!-- AWeber Comment subscriber status field -->
            <input type="hidden" id="aweber-settings-hidden-comment-checkbox-value" 
                name="aweber_comment_checkbox_toggle" value="<?php echo $options['create_subscriber_comment_checkbox'];?>" />

            <!-- AWeber Register subscriber status field -->
            <input type="hidden" id="aweber-settings-hidden-registration-checkbox-value" 
                name="aweber_registration_checkbox_toggle" value="<?php echo $options['create_subscriber_registration_checkbox'];?>" />

            <!-- AWeber Comment subscriber tag field -->
            <input type="hidden" id="aweber-settings-hidden-comment-tags" 
                name="aweber_comment_subscriber_tags" value="<?php echo $options['aweber_comment_subscriber_tags'];?>" />

            <!-- AWeber Register subscriber tag field -->
            <input type="hidden" id="aweber-settings-hidden-register-tags" 
                name="aweber_register_subscriber_tags" value="<?php echo $options['aweber_register_subscriber_tags'];?>" />

            <!-- AWeber Comment Subscriber signup text -->
            <input type="hidden" id="aweber-settings-hidden-comment-text-value" 
                name="aweber_comment_subscriber_text" value="<?php echo $options['aweber_comment_subscriber_text'];?>" />

            <!-- AWeber Regsiter Subscriber signup text -->
            <input type="hidden" id="aweber-settings-hidden-register-text-value" 
                name="aweber_register_subscriber_text" value="<?php echo $options['aweber_register_subscriber_text'];?>" />

            <!-- AWeber Analytics status field -->
            <input type="hidden" id="aweber-settings-hidden-analytics-checkbox-toggle" 
                name="aweber_analytics_checkbox_toggle" value="<?php echo $options['aweber_add_analytics_checkbox'];?>" />

        <?php } else if($temp_error || $error) { ?>
            <br />
            <br />
        <?php } else { ?>
            <table class="form-table">
            <tr valign="top">
            <th scope="row">Step 1:</th>
            <td><a target="_blank"
                href="https://auth.aweber.com/1.0/oauth/authorize_app/f49b1bcf">Click here to get your authorization code</a>.
            </tr>

            <tr valign="top">
            <th scope="row">Step 2: Paste in your authorization code:</th>
            <td><input type="text" name="aweber_webform_oauth_id"/></td>
            </table>
            <p class="submit">
                <input type="hidden" name="_wp_http_referer" value="<?php echo admin_url('admin.php?page=aweber.php'); ?>" />
                <input type="submit" id="aweber-settings-button" class="button-primary" value="<?php _e($button_value) ?>" />
                <?php if(wp_is_mobile()): ?>
                    <a target="_blank" style="display:block;margin-top: 10px" href="https://www.aweber.com/account-signup.html">Don&apos;t have an account? Sign up today&#33;</a>
                <?php else:?>
                    <a target="_blank" style="margin-left: 90px" href="https://www.aweber.com/account-signup.html">Don&apos;t have an account? Sign up today&#33;</a>
                <?php endif; ?>
            </p>
        <?php } ?>

        <?php if ($authorization_removed or $authorize_success): ?>
            <script type="text/javascript" >
                jQuery.noConflict();
                jQuery("#aweber_auth_error").hide();
            </script>
        <?php endif ?>

        <input type="hidden" name="action" value="update" />
        <input type="hidden" name="page_options" value="aweber_webform_oauth_id" />

        <script type="text/javascript">
            jQuery('#aweber-settings-save-button').live('click', function() {
                var comment_list = jQuery('.AWeberWebformPluginWidgetOptions-comment-list').val();
                var register_list = jQuery('.AWeberWebformPluginWidgetOptions-register-list').val();

                jQuery('#aweber-settings-hidden-value').val('FALSE');

                if (jQuery('#aweber-create-subscriber-comment-checkbox').is(':checked')) {
                    jQuery('#aweber-settings-hidden-comment-subscriber-listid').val(comment_list);
                    jQuery('#aweber-settings-hidden-comment-tags').val(jQuery('#aweber-comment-subscriber-tags-input').val());
                    jQuery('#aweber-settings-hidden-comment-text-value').val(jQuery('#aweber-comment-subscriber-input').val());
                } else {
                    jQuery('#aweber-settings-hidden-comment-subscriber-listid').val('FALSE');
                    jQuery('#aweber-settings-hidden-comment-tags').val('');
                    jQuery('#aweber-settings-hidden-comment-text-value').val('');
                }

                if (jQuery('#aweber-create-subscriber-registration-checkbox').is(':checked')) {
                    jQuery('#aweber-settings-hidden-register-subscriber-listid').val(register_list);
                    jQuery('#aweber-settings-hidden-register-tags').val(jQuery('#aweber-register-subscriber-tags-input').val());
                    jQuery('#aweber-settings-hidden-register-text-value').val(jQuery('#aweber-register-subscriber-input').val());
                } else {
                    jQuery('#aweber-settings-hidden-register-subscriber-listid').val('FALSE');
                    jQuery('#aweber-settings-hidden-register-tags').val('');
                    jQuery('#aweber-settings-hidden-register-text-value').val('');
                }
            });

            jQuery('#aweber-create-subscriber-comment-checkbox').live('change', function() {
                if (jQuery(this).attr('checked') != undefined &&
                    jQuery(this).attr('checked') != false) {
                    jQuery('#aweber-settings-hidden-comment-checkbox-value').val('ON');
                }
                else {
                    jQuery('#aweber-settings-hidden-comment-checkbox-value').val('OFF');
                }
            });
            jQuery('#aweber-create-subscriber-registration-checkbox').live('change', function() {
                if (jQuery(this).attr('checked') != undefined &&
                    jQuery(this).attr('checked') != false) {
                    jQuery('#aweber-settings-hidden-registration-checkbox-value').val('ON');
                }
                else {
                    jQuery('#aweber-settings-hidden-registration-checkbox-value').val('OFF');
                }
            });
            jQuery('#aweber-add-analytics-checkbox').live('change', function() {
                if (jQuery(this).is(':checked')) {
                    jQuery('#aweber-settings-hidden-analytics-checkbox-toggle').val('ON');
                } else {
                    jQuery('#aweber-settings-hidden-analytics-checkbox-toggle').val('OFF');
                }
            });
        </script>
    </form>
</div>
