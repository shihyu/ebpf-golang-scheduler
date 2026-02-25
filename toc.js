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
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><a href="day01.html"><strong aria-hidden="true">1.</strong> Day 01 - 30 篇文帶你用 eBPF 與 Golang 打造 Linux Scheduler</a></li><li class="chapter-item expanded "><a href="day02.html"><strong aria-hidden="true">2.</strong> Day 02 - eBPF 的誕生與演進史</a></li><li class="chapter-item expanded "><a href="day03.html"><strong aria-hidden="true">3.</strong> Day 03 - eBPF 架構深度解析</a></li><li class="chapter-item expanded "><a href="day04.html"><strong aria-hidden="true">4.</strong> Day 04 - 開發環境搭建與工具鏈介紹</a></li><li class="chapter-item expanded "><a href="day05.html"><strong aria-hidden="true">5.</strong> Day 05 - 第一個 eBPF 程式：Hello World</a></li><li class="chapter-item expanded "><a href="day06.html"><strong aria-hidden="true">6.</strong> Day 06 - eBPF Maps 詳解與使用</a></li><li class="chapter-item expanded "><a href="day07.html"><strong aria-hidden="true">7.</strong> Day 07 - eBPF 網路程式設計入門</a></li><li class="chapter-item expanded "><a href="day08.html"><strong aria-hidden="true">8.</strong> Day 08 - 實戰：打造 Tiny Load Balancer</a></li><li class="chapter-item expanded "><a href="day09.html"><strong aria-hidden="true">9.</strong> Day 09 - eBPF CO-RE</a></li><li class="chapter-item expanded "><a href="day10.html"><strong aria-hidden="true">10.</strong> Day 10 - 內核追蹤與監控</a></li><li class="chapter-item expanded "><a href="day11.html"><strong aria-hidden="true">11.</strong> Day 11 - eBPF skeleton</a></li><li class="chapter-item expanded "><a href="day12.html"><strong aria-hidden="true">12.</strong> Day 12 - struct_ops 與 sched_ext 簡介</a></li><li class="chapter-item expanded "><a href="day13.html"><strong aria-hidden="true">13.</strong> Day 13 - Scheduling Cycle</a></li><li class="chapter-item expanded "><a href="day14.html"><strong aria-hidden="true">14.</strong> Day 14 - scx_simple 實作解說</a></li><li class="chapter-item expanded "><a href="day15.html"><strong aria-hidden="true">15.</strong> Day 15 - scx_rustland 解說</a></li><li class="chapter-item expanded "><a href="day16.html"><strong aria-hidden="true">16.</strong> Day 16 - scx_goland_core 移植與挑戰（一）：page fault</a></li><li class="chapter-item expanded "><a href="day17.html"><strong aria-hidden="true">17.</strong> Day 17 - scx_goland_core 移植與挑戰（二）：watchdog failed to check in for default timeout</a></li><li class="chapter-item expanded "><a href="day18.html"><strong aria-hidden="true">18.</strong> Day 18 - scx_goland_core 移植與挑戰（三）：data unsync</a></li><li class="chapter-item expanded "><a href="day19.html"><strong aria-hidden="true">19.</strong> Day 19 - Gthulhu 系統設計</a></li><li class="chapter-item expanded "><a href="day20.html"><strong aria-hidden="true">20.</strong> Day 20 - Gthulhu API Server Design</a></li><li class="chapter-item expanded "><a href="day21.html"><strong aria-hidden="true">21.</strong> Day 21 - 使用 Kubernetes 部署 Gthulhu</a></li><li class="chapter-item expanded "><a href="day22.html"><strong aria-hidden="true">22.</strong> Day 22 - 搶佔式任務處理</a></li><li class="chapter-item expanded "><a href="day23.html"><strong aria-hidden="true">23.</strong> Day 23 - 整合 free5GC 實作低延遲資料層處理（上）</a></li><li class="chapter-item expanded "><a href="day24.html"><strong aria-hidden="true">24.</strong> Day 24 - 整合 free5GC 實作低延遲資料層處理（下）</a></li><li class="chapter-item expanded "><a href="day25.html"><strong aria-hidden="true">25.</strong> Day 25 - 實作自動化測試流水線</a></li><li class="chapter-item expanded "><a href="day26.html"><strong aria-hidden="true">26.</strong> Day 26 - AI 賦能的智慧排程器</a></li><li class="chapter-item expanded "><a href="day27.html"><strong aria-hidden="true">27.</strong> Day 27 - 可插拔式排程器</a></li><li class="chapter-item expanded "><a href="day28.html"><strong aria-hidden="true">28.</strong> Day 28 - 使用 plugin 模式實作簡易排程器</a></li><li class="chapter-item expanded "><a href="day29.html"><strong aria-hidden="true">29.</strong> Day 29 - 使用 perfetto 觀察排程器行為</a></li><li class="chapter-item expanded "><a href="day30.html"><strong aria-hidden="true">30.</strong> Day 30 - 結語：開源困境與挑戰</a></li></ol>';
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
