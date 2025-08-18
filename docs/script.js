// ===== Theme Toggle ===== //
const sidebar = document.getElementById("sidebar");
const sidebarToggleBtn = document.getElementById("sidebar-toggle");
const themeToggleBtn = document.getElementById("theme-toggle");
const main = document.getElementById("main");
const content = document.getElementById("content");
const markdownSection = document.getElementById("markdown-section");
const sections = markdownSection.querySelectorAll("h1,h2,h3,h4,h5,h6");
const sectionLinks = document.querySelectorAll(".section-link");


// ===== Theme Toggle ===== //
const themeToggle = function (e) {
	var newTheme = e.matches?"dark":"light";
	document.documentElement.setAttribute('data-theme',newTheme);
	localStorage.setItem("theme",newTheme);
};

themeToggleBtn.addEventListener("click", () => {
	var darkTheme = localStorage.getItem("theme") == "dark";
	themeToggle({matches:!darkTheme});
});

const media = window.matchMedia("(prefers-color-scheme: dark)");
media.addEventListener("change", themeToggle);
themeToggle(media);


// ===== Sidebar Toggle ===== //
sidebarToggleBtn.addEventListener("click", () => {
	main.classList.toggle("menu-show");
});


// ===== Smooth Scroll ===== //
document.querySelectorAll(".sidebar-nav .section-link").forEach(link => {
	link.addEventListener("click", e => {
		e.preventDefault();
		var targetId = link.getAttribute("href").slice(1);
		//try{ targetId = decodeURI(targetId); }catch{}
		const target = document.getElementById(targetId);
		if (target) {
			content.scrollTo({
				top: target.offsetTop - 96,
				behavior: "smooth"
			});
		}

		document.querySelectorAll(".sidebar-nav li.active").forEach(item =>{
			item.classList.remove('active');
		});

		// Close sidebar on mobile after click
		var li = link.parentElement;
		li = li.nodeName == 'LI' ? li : li.parentElement
		li.classList.add("active");
	});
});


// ===== ScrollSpy ===== //
content.addEventListener("scroll", () => {
	let current = "";
	for( var i = 0; i < sections.length; i++ ){
		const sectionTop = sections[i].offsetTop - 96;
		if (sectionTop >= content.scrollTop) {
			current = sections[i].getAttribute("id");
			break;
		}
	}
	
	if(!current){
		return false;
	}

	sectionLinks.forEach(link => {
		//if (link.getAttribute("href").slice(1).toUpperCase() == encodeURI(current).toUpperCase() ) {
		if (link.getAttribute("href").slice(1).toUpperCase() == current.toUpperCase() ) {
			var li = link.parentElement;
			li = li.nodeName == 'LI' ? li : li.parentElement
			li.classList.add("active");
		}else{
			var li = link.parentElement;
			li = li.nodeName == 'LI' ? li : li.parentElement
			li.classList.remove("active");
		}
	});
});
