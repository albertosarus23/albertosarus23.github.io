/*
	Phantom by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body');

	// Breakpoints.
		breakpoints({
			xlarge:   [ '1281px',  '1680px' ],
			large:    [ '981px',   '1280px' ],
			medium:   [ '737px',   '980px'  ],
			small:    [ '481px',   '736px'  ],
			xsmall:   [ '361px',   '480px'  ],
			xxsmall:  [ null,      '360px'  ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Touch?
		if (browser.mobile)
			$body.addClass('is-touch');

	// Forms.
		var $form = $('form');

		// Auto-resizing textareas.
			$form.find('textarea').each(function() {

				var $this = $(this),
					$wrapper = $('<div class="textarea-wrapper"></div>'),
					$submits = $this.find('input[type="submit"]');

				$this
					.wrap($wrapper)
					.attr('rows', 1)
					.css('overflow', 'hidden')
					.css('resize', 'none')
					.on('keydown', function(event) {

						if (event.keyCode == 13
						&&	event.ctrlKey) {

							event.preventDefault();
							event.stopPropagation();

							$(this).blur();

						}

					})
					.on('blur focus', function() {
						$this.val($.trim($this.val()));
					})
					.on('input blur focus --init', function() {

						$wrapper
							.css('height', $this.height());

						$this
							.css('height', 'auto')
							.css('height', $this.prop('scrollHeight') + 'px');

					})
					.on('keyup', function(event) {

						if (event.keyCode == 9)
							$this
								.select();

					})
					.triggerHandler('--init');

				// Fix.
					if (browser.name == 'ie'
					||	browser.mobile)
						$this
							.css('max-height', '10em')
							.css('overflow-y', 'auto');

			});

	// Menu.
		var $menu = $('#menu');

		$menu.wrapInner('<div class="inner"></div>');

		$menu._locked = false;

		$menu._lock = function() {

			if ($menu._locked)
				return false;

			$menu._locked = true;

			window.setTimeout(function() {
				$menu._locked = false;
			}, 350);

			return true;

		};

		$menu._show = function() {

			if ($menu._lock())
				$body.addClass('is-menu-visible');

		};

		$menu._hide = function() {

			if ($menu._lock())
				$body.removeClass('is-menu-visible');

		};

		$menu._toggle = function() {

			if ($menu._lock())
				$body.toggleClass('is-menu-visible');

		};

		$menu
			.appendTo($body)
			.on('click', function(event) {
				event.stopPropagation();
			})
			.on('click', 'a', function(event) {

				var href = $(this).attr('href');

				event.preventDefault();
				event.stopPropagation();

				// Hide.
					$menu._hide();

				// Redirect.
					if (href == '#menu')
						return;

					window.setTimeout(function() {
						window.location.href = href;
					}, 350);

			})
			.append('<a class="close" href="#menu">Close</a>');

		$body
			.on('click', 'a[href="#menu"]', function(event) {

				event.stopPropagation();
				event.preventDefault();

				// Toggle.
					$menu._toggle();

			})
			.on('click', function(event) {

				// Hide.
					$menu._hide();

			})
			.on('keydown', function(event) {

				// Hide on escape.
					if (event.keyCode == 27)
						$menu._hide();

			});

})(jQuery);

// Videos when a page is opened straight from a file.
// YouTube refuses to play inside pages loaded from disk (file://) and shows
// "Video player configuration error". In that one case, swap each embedded
// player for the video's thumbnail linked to YouTube. Pages served by a web
// server (the published site, or http://localhost) are left untouched.
(function() {

	if (window.location.protocol !== 'file:')
		return;

	var frames = document.querySelectorAll('iframe[src*="youtube.com/embed/"], iframe[src*="youtube-nocookie.com/embed/"]');

	Array.prototype.forEach.call(frames, function(frame) {

		var id = (frame.getAttribute('src').split('/embed/')[1] || '').split(/[?&#]/)[0];

		if (!id)
			return;

		var link = document.createElement('a'),
			img = document.createElement('img'),
			note = document.createElement('span'),
			width = parseInt(frame.getAttribute('width'), 10);

		link.className = 'video-fallback';
		link.href = 'https://www.youtube.com/watch?v=' + id;
		link.target = '_blank';
		link.rel = 'noopener';
		link.title = 'Play on YouTube';

		if (width)
			link.style.maxWidth = width + 'px';

		img.alt = 'Video preview';
		img.onload = function() {

			// A missing large thumbnail comes back as a tiny placeholder: use the standard one.
				if (img.naturalWidth <= 120 && img.src.indexOf('hqdefault') == -1)
					img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';

		};
		img.src = 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg';

		note.className = 'video-fallback-note';
		note.textContent = 'This page was opened from a file, so the video opens on YouTube. On the published site it plays right here.';

		link.appendChild(img);
		frame.parentNode.replaceChild(link, frame);
		link.parentNode.insertBefore(note, link.nextSibling);

	});

})();
