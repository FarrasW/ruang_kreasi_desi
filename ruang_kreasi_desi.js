const sections = document.querySelectorAll('.section');
	const navLinks = document.querySelectorAll('.nav-link');
	let currentSection = 'home';
	
	window.addEventListener('scroll', () => {
	sections.forEach(section => {
	if(window.scrollY >= (section.offsetTop - 200)){
	currentSection = section.id;
	}
	});
	
	navLinks.forEach(navLink => {
	if(navLink.href.includes(currentSection)){
	document.querySelector('.active').classList.remove('active');
	navLink.classList.add('active');
	}
	})
	});