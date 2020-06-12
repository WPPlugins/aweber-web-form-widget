<?php
/*
 * Template Name: AWeber Landing Page
 * description: >- Page template without sidebar
 */
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
	<head>
		<meta charset="utf-8">
		<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
		<style>
			.entry-header {
				display: none;
			}
			p:empty {
				display:none;
			}
		</style>
	</head>
	<body>
		<section class="content-area">
			<?php
			    global $post;
			    echo get_post_field('post_content', $post->ID);
			?>
		</section>
	</body>
</html>