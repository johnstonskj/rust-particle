// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><a href="index.html"><strong aria-hidden="true">1.</strong> Introduction</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="intro-philosophy.html"><strong aria-hidden="true">1.1.</strong> The Particle philosophy</a></li><li class="chapter-item expanded "><a href="intro-why.html"><strong aria-hidden="true">1.2.</strong> Why &quot;Particle&quot;?</a></li><li class="chapter-item expanded "><a href="intro-what-is.html"><strong aria-hidden="true">1.3.</strong> What is a Particle?</a></li></ol></li><li class="chapter-item expanded "><a href="categories.html"><strong aria-hidden="true">2.</strong> Categories</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="cat-classification.html"><strong aria-hidden="true">2.1.</strong> Classification</a></li><li class="chapter-item expanded "><a href="cat-builder.html"><strong aria-hidden="true">2.2.</strong> Builders</a></li><li class="chapter-item expanded "><a href="cat-configuration.html"><strong aria-hidden="true">2.3.</strong> Configuration</a></li><li class="chapter-item expanded "><a href="cat-error.html"><strong aria-hidden="true">2.4.</strong> Errors</a></li><li class="chapter-item expanded "><a href="cat-property.html"><strong aria-hidden="true">2.5.</strong> Properties</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="cat-identifier.html"><strong aria-hidden="true">2.5.1.</strong> Identifiers</a></li><li class="chapter-item expanded "><a href="cat-name.html"><strong aria-hidden="true">2.5.2.</strong> Names</a></li><li class="chapter-item expanded "><a href="cat-priority.html"><strong aria-hidden="true">2.5.3.</strong> Priorities</a></li><li class="chapter-item expanded "><a href="cat-state.html"><strong aria-hidden="true">2.5.4.</strong> States</a></li></ol></li><li class="chapter-item expanded "><a href="cat-utility.html"><strong aria-hidden="true">2.6.</strong> Utilities</a></li><li class="chapter-item expanded "><a href="cat-validation.html"><strong aria-hidden="true">2.7.</strong> Validation</a></li><li class="chapter-item expanded "><a href="cat-value.html"><strong aria-hidden="true">2.8.</strong> Values</a></li></ol></li><li class="chapter-item expanded "><a href="crates.html"><strong aria-hidden="true">3.</strong> Crates</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="crate-particle.html"><strong aria-hidden="true">3.1.</strong> particle (core)</a></li></ol></li><li class="chapter-item expanded "><a href="LICENSE.html"><strong aria-hidden="true">4.</strong> License</a></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0].split("?")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
