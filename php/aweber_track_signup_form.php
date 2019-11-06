<?php
    use AWeberWebFormPluginNamespace as AWeberWebformPluginAlias;
?>

<style type="text/css">
	.fleft {
		float: left;
	}
	.fright {
		float: right;
	}
	.btn {
	    font-weight: 400;
	    text-align: center;
	    vertical-align: middle;
	    border: 1px solid transparent;
	    padding: 5px 10px;
	    font-size: 1rem;
	    line-height: 15px;
	    border-radius: .25rem;
	    cursor: pointer;
	    text-decoration: none;
	}
	.btn-success {
		color: #fff;
	    background-color: #28a745;
	    border-color: #28a745;
	}
	.btn:hover {
		color: #fff;
	}
	.clearfix {
		clear: both;
	}
	.font16 {
		font-size: 16px;
	}
	.list-view {
		margin-top: 10px;
	}
	.list-view select {
		width: 200px;
		margin-right: 10px;
	}
	.list-view span {
		vertical-align: middle;
	}
	.signup-webform-list, .split-webform-list {
		color: #505e67;
		text-align: left;
		margin-top: 5px;
	}
	.signup-webform-list thead, .split-webform-list thead {
		background-color: #e4e4e4;
	}
	.signup-webform-list th, .signup-webform-list td, .split-webform-list th, .split-webform-list td {
		padding: 15px;
		border-top: 1px solid #eceeef;
		border-bottom: 2px solid #eceeef;
	}
	.split-webform-list td {
		border-right: 2px solid #eceeef;
	}
	.signup-webform-list td, .split-webform-list td { 
		font-weight: 400;
	}
	.signup-webform-list tr:nth-child(even) {
		background-color: #e4e4e4;
	}
	.split-webform-list tr:nth-child(even) > td:nth-child(n+1) {
		background-color: #e4e4e4;
	}
	.table-scroll {
		height: 250px;
		overflow-y: scroll;
	}
</style>

<?php
	$pluginAdminOptions = get_option($this->adminOptionsName);
	$options = get_option($this->widgetOptionsName);

	if ($pluginAdminOptions['access_key']):
		$error_code = '';
		try {
            $aweber = $this->_get_aweber_api($pluginAdminOptions['consumer_key'], $pluginAdminOptions['consumer_secret']);
            $account = $aweber->getAccount($pluginAdminOptions['access_key'], $pluginAdminOptions['access_secret']);
        } catch (AWeberWebformPluginAlias\AWeberException $exc) {
			$error_ = get_class($exc);
			$error_code  = $exc->status;
            $description = $exc->getMessage();
            if (stripos($description, 'labs.aweber.com') !== false) {
				$description = preg_replace('/http.*$/i', '', $description);  # strip labs.aweber.com documentation url from error message
            }
			$account = null;
        } catch (AWeberWebformPluginAlias\AWeberAPIException $exc){
        	$description = $exc->getMessage();
        	$error_code  = $exc->status;
            if (stripos($description, 'labs.aweber.com') !== false) {
				$description = preg_replace('/http.*$/i', '', $description);  # strip labs.aweber.com documentation url from error message
            }
            $account = null;
        } catch (AWeberWebformPluginAlias\AWeberOAuthDataMissing $exc){
			$account = null;
        } catch (\Exception $exc) {
            $description = $exc->getMessage();
            $account = null;
        }

      	if (!$account):
            if($error_ != null && $error_ != 'AWeberWebFormPluginNamespace\AWeberOAuthException' && $error_ != 'AWeberWebFormPluginNamespace\AWeberOAuthDataMissing') {
                $this->displayCustomErrorMessages($error_code, $description);
            } else {
            	$error = True;
	            $this->displayCustomErrorMessages($error_code, $description);
				$this->deauthorize();
            }
        else: ?>
			<div class="wrap">
				<div class="fleft">
					<h2>Sign Up Forms</h2>
				</div>

				<?php
				$webform_list_ids = array();
		        foreach ($account->getWebForms() as $webform) {
			        $link_parts = explode('/', $webform->url);
			        array_push($webform_list_ids, $link_parts[4]);
			    }
				?>

				<div class="fright list-view">
					<span class="font16">List:</span> 
					<select class="widefat <?php echo $this->widgetOptionsName; ?>-list" data-type="sigup-form" name="<?php echo $this->widgetOptionsName; ?>[list]" id="<?php echo $this->widgetOptionsName; ?>-list">
						<option value="FALSE">Select A List</option>
						<?php foreach ($account->lists as $list): ?>
							<option <?php echo $options['selected_signup_form_list_id'] == $list->id ? 'selected' : '' ?> value="<?php echo $list->id; ?>"><?php echo $list->name; ?></option>
				        <?php endforeach; ?>
					</select>
					<a href="https://www.aweber.com/users/web_forms/edit/" target="_blank" class="btn btn-success">Create</a>
				</div>
				<div class="clearfix"></div>
				<div class="table-scroll">
					<table class="signup-webform-list" cellpadding="0" cellspacing="0" width="100%">
						<thead>
						 	<tr>
						    	<th>Name</th>
						    	<th>Shortcode</th>
						    	<th>Tags</th>
						    	<th>Type</th>
						    	<th>Displays</th>
						    	<th>Submissions</th>
						    	<th>Conversion Rate</th>
						    	<th>Where?</th>
						 	</tr>
						</thead>
						<tbody>
							<tr>
								<td colspan="6">Please select the list to display webforms</td>
							</tr>
						</tbody>
					</table>
				</div>

				<hr>

				<?php
				$split_webform_list_ids = array();
		        foreach ($account->getWebFormSplitTests() as $webform){
			        $link_parts = explode('/', $webform->url);
			        array_push($split_webform_list_ids, $link_parts[4]);
			    }
				?>

				<div class="fleft">
					<h2>Split Tests</h2>
				</div>
				<div class="fright list-view">
					<span class="font16">List:</span> 
					<select class="widefat <?php echo $this->widgetOptionsName; ?>-list" data-type="split-test" name="<?php echo $this->widgetOptionsName; ?>[list]" id="<?php echo $this->widgetOptionsName; ?>-list">
						<option value="FALSE">Select A List</option>
						<?php foreach ($account->lists as $list): ?>
							<option <?php echo $options['selected_split_test_form_list_id'] == $list->id ? 'selected' : '' ?> value="<?php echo $list->id; ?>"><?php echo $list->name; ?></option>
				        <?php endforeach; ?>
					</select>
					<a href="https://www.aweber.com/users/web_form_splits/create/" target="_blank" class="btn btn-success">Create</a>
				</div>
				<div class="clearfix"></div>
				<div class="table-scroll">
					<table class="split-webform-list" cellpadding="0" cellspacing="0" width="100%">
						<thead>
						 	<tr>
						 	<th>Split Test Actions</th>
						    	<th>Sign Up Form</th>
						    	<th>Tags</th>
						    	<th>Probability</th>
						    	<th>Displays</th>
						    	<th>Subscribers</th>
						    	<th>S/D</th>
						    	<th>Unique Displays</th>
						    	<th>S/UD</th>
						 	</tr>
						</thead>
						<tbody>
							<tr>
								<td colspan="8">Please select the list to display webforms</td>
							</tr>
						</tbody>
					</table>
				</div>

			</div>

			<script type="text/javascript">
				jQuery('.AWeberWebformPluginWidgetOptions-list').change(function(){
					if (typeof(<?php echo $this->widgetOptionsName; ?>) != 'undefined') { return; }

					var list_id = jQuery(this).val();
					if (list_id == 'FALSE') {
						return false;
					}

					var record_type = jQuery(this).attr('data-type');
					var selector = '.signup-webform-list';
					if (record_type == 'split-test') {
						selector = '.split-webform-list';
					}

					var data = {
						'action': 'get_signup_webforms',
						'type'	: record_type,
						'list_id': list_id
					}
					jQuery(selector).find('tbody').html('<tr><td colspan="10">Please wait Fetching the webforms...</td></tr>');

					// since 2.8 ajaxurl is always defined in the admin header and points to admin-ajax.php
					jQuery.getJSON(ajaxurl, data, function(response){
						if (response.status == 'error') {
							jQuery(selector).find('tbody').html('<tr><td colspan="10">' + response.message + '</td></tr>');
							return;
						}

						var web_forms = '';
						if (record_type == 'sigup-form') {
							jQuery.each(response.webforms, function(key, value) {
								web_forms += '<tr>\
							   		<td>' + value.name + '</td>\
							   		<td>' + value.shortcode + '</td>\
							   		<td>' + (value.tags || '-') + '</td>\
									<td>' + value.type + '</td>\
							   		<td>' + value.displays + '</td>\
							   		<td>' + value.submissions + '</td>\
							   		<td>' + value.conversion_rate + '</td>\
							   		<td>' + value.widget_sidebar_name +'</td>\
								</tr>';
							});
						} else if(record_type == 'split-test') {
							jQuery.each(response.webforms, function(key, value) {
								jQuery.each(value.webform_split_tests, function(k, v){
									web_forms += '<tr>';
									if (k == 0) {
										web_forms += '<td rowspan="'+value.size+'"> <b> Name: </b> '
										 + value.test_name + ' </br> <b> Where: </b>' + value.widget_sidebar_name + '</br> <br> <b> Shortcode: </b> </br> ' +  value.shortcode + ' </td>';
									}
									web_forms += '<td>' + v.sign_up_form + '</td>\
										<td>' + (v.tags || '-') + '</td>\
										<td>' + v.probability + '</td>\
										<td>' + v.displays + '</td>\
										<td>' + v.subscribers + '</td>\
										<td>' + v.s_d + '</td>\
										<td>' + v.unique_displays + '</td>\
										<td>' + v.s_ud + '</td>\
									</tr>';
								});
							});
						}
						jQuery(selector).find('tbody').html(web_forms);	
					});
				});
				jQuery('.AWeberWebformPluginWidgetOptions-list').change();
			</script>
		<?php endif;?>
<?php else: ?>
	<div class="wrap">
		<h2>Sign Up Forms</h2>
	</div>
<?php endif;  ?>
