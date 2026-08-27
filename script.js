/* =========================================================
   SUDHEER PRAJAPATI — PREMIUM PORTFOLIO
   JAVASCRIPT
   ========================================================= */


/* =========================
   SCROLL PROGRESS BAR
   ========================= */

const progressBar =
    document.querySelector(".progress");


window.addEventListener("scroll", function () {

    const scrollTop =
        window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;


    if (documentHeight <= 0) {
        progressBar.style.width = "0%";
        return;
    }


    const scrollPercentage =
        (scrollTop / documentHeight) * 100;


    progressBar.style.width =
        scrollPercentage + "%";

});



/* =========================
   SCROLL REVEAL ANIMATION
   ========================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(function (element) {

    revealObserver.observe(element);

});



/* =========================
   MOBILE MENU
   ========================= */

const menuButton =
    document.querySelector(".menu");


const navigation =
    document.querySelector(".navigation");


menuButton.addEventListener(
    "click",
    function () {

        navigation.classList.toggle(
            "mobile-active"
        );

    }
);



/* =========================
   CLOSE MOBILE MENU
   ========================= */

const navigationLinks =
    document.querySelectorAll(
        ".navigation a"
    );


navigationLinks.forEach(function (link) {

    link.addEventListener(
        "click",
        function () {

            navigation.classList.remove(
                "mobile-active"
            );

        }
    );

});



/* =========================
   ACTIVE NAVIGATION LINK
   ========================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navLinks =
    document.querySelectorAll(
        ".navigation a"
    );


window.addEventListener(
    "scroll",
    function () {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;


            if (
                window.scrollY >= sectionTop &&
                window.scrollY <
                sectionTop + sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(function (link) {

            link.classList.remove(
                "active"
            );


            const target =
                link.getAttribute("href");


            if (
                target ===
                "#" + currentSection
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);



/* =========================
   TERMINAL TYPING EFFECT
   ========================= */

const terminal =
    document.querySelector(
        ".terminal-body"
    );


if (terminal) {

    terminal.addEventListener(
        "mouseenter",
        function () {

            terminal.style.boxShadow =
                "0 0 30px rgba(201,255,84,0.08)";

        }
    );


    terminal.addEventListener(
        "mouseleave",
        function () {

            terminal.style.boxShadow =
                "none";

        }
    );

}



/* =========================
   CURRENT YEAR
   ========================= */

const footerYear =
    document.querySelector(
        "footer span"
    );


if (footerYear) {

    footerYear.textContent =
        "© " +
        new Date().getFullYear() +
        " Sudheer Prajapati";

}



/* =========================
   PAGE LOAD
   ========================= */

window.addEventListener(
    "load",
    function () {

        document.body.classList.add(
            "loaded"
        );

    }
);