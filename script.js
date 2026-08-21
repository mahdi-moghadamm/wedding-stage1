document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // OPENING SCREEN
    // =========================================

    const seal = document.getElementById("wax-seal");
    const openingScreen =
        document.getElementById("opening-screen");

    const weddingMusic =
        document.getElementById("wedding-music");

    let invitationOpened = false;


    function openInvitation() {

        if (invitationOpened) return;

        invitationOpened = true;


        // MUSIC
        if (weddingMusic) {

            weddingMusic.volume = 0.65;

            weddingMusic.play().catch((error) => {
                console.log(
                    "Music could not start:",
                    error
                );
            });

        }


        // SEAL ANIMATION
        if (seal) {

            seal.classList.add("seal-pressed");

        }


        // LIGHT TRANSITION
        setTimeout(() => {

            document.body.classList.add(
                "invitation-opening"
            );

        }, 250);


        // SHOW INVITATION
        setTimeout(() => {

            document.body.classList.add(
                "invitation-open"
            );

        }, 1150);


        // REMOVE OPENING SCREEN
        setTimeout(() => {

            if (openingScreen) {

                openingScreen.style.display =
                    "none";

            }

        }, 2400);

    }


    // CLICK
    if (seal) {

        seal.addEventListener(
            "click",
            openInvitation
        );


        // KEYBOARD
        seal.addEventListener(
            "keydown",
            (event) => {

             if (
    event.key === "Enter" ||
    event.key === " "
) {

                    event.preventDefault();

                    openInvitation();

                }

            }
        );

    }


    // =========================================
    // STAGE 2 — CONFIG DATA
    // =========================================

    const coupleNameElement =
        document.getElementById("couple-name");

    const introductionElement =
        document.getElementById(
            "introduction-text"
        );

    const loveTextElement =
        document.getElementById(
            "hero-love-text"
        );


    if (
        coupleNameElement &&
        weddingConfig.coupleName
    ) {

        coupleNameElement.textContent =
            weddingConfig.coupleName;

    }


    if (
        introductionElement &&
        weddingConfig.introductionText
    ) {

        introductionElement.textContent =
            weddingConfig.introductionText;

    }


    if (
        loveTextElement &&
        weddingConfig.loveTexts &&
        weddingConfig.loveTexts.length > 0
    ) {

        loveTextElement.textContent =
            weddingConfig.loveTexts[0];

    }


    // =========================================
    // HERO IMAGE
    // =========================================

    const heroImageElement =
        document.getElementById("hero-image");


    if (
        heroImageElement &&
        weddingConfig.heroImage
    ) {

        heroImageElement.src =
            weddingConfig.heroImage;

    }


    // =========================================
    // COUNTDOWN
    // ۲۶ شهریور ۱۴۰۵ — ساعت ۱۸:۰۰
    // =========================================

    const countDays =
        document.getElementById("count-days");

    const countHours =
        document.getElementById("count-hours");

    const countMinutes =
        document.getElementById(
            "count-minutes"
        );

    const countSeconds =
        document.getElementById(
            "count-seconds"
        );


    function persianNumber(number) {

        return String(number)
            .padStart(2, "0")
            .replace(
                /\d/g,
                digit =>
                    "۰۱۲۳۴۵۶۷۸۹"[digit]
            );

    }


    const weddingDate =
        new Date(
            "2026-09-17T18:00:00+03:30"
            );


    function updateCountdown() {

        if (
            !countDays ||
            !countHours ||
            !countMinutes ||
            !countSeconds
        ) {

            return;

        }


        const now = new Date();


        const difference =
            weddingDate.getTime() -
            now.getTime();


        if (difference <= 0) {

            countDays.textContent = "۰۰";
            countHours.textContent = "۰۰";
            countMinutes.textContent = "۰۰";
            countSeconds.textContent = "۰۰";

            return;

        }


        const totalSeconds =
            Math.floor(
                difference / 1000
            );


        const days =
            Math.floor(
                totalSeconds / 86400
            );


        const hours =
            Math.floor(
                (totalSeconds % 86400) /
                3600
            );


        const minutes =
            Math.floor(
                (totalSeconds % 3600) /
                60
            );


        const seconds =
            totalSeconds % 60;


        countDays.textContent =
            persianNumber(days);

        countHours.textContent =
            persianNumber(hours);

        countMinutes.textContent =
            persianNumber(minutes);

        countSeconds.textContent =
            persianNumber(seconds);

    }


    updateCountdown();

    setInterval(
        updateCountdown,
        1000
    );


    // =========================================
    // STAGE 5 — WEDDING LOCATION
    // =========================================

    const locationVenue =
        document.getElementById(
            "location-venue"
        );

    const locationAddress =
        document.getElementById(
            "location-address"
        );

    const locationMapButton =
        document.getElementById(
            "location-map-button"
        );


    if (
        locationVenue &&
        weddingConfig.weddingLocation
    ) {

        locationVenue.textContent =
            weddingConfig
                .weddingLocation
                .venue;

    }


    if (
        locationAddress &&
        weddingConfig.weddingLocation
    ) {

        locationAddress.innerHTML =
            weddingConfig
                .weddingLocation
                .address
                .replace(
                    " بعد از ",
                    "<br>بعد از "
                );

    }


    if (
        locationMapButton &&
        weddingConfig.weddingLocation
    ) {

        const mapUrl =
            weddingConfig
                .weddingLocation
                .mapUrl;


        if (
            mapUrl &&
            mapUrl.trim() !== ""
        ) {

            locationMapButton.href =
                mapUrl;

            locationMapButton.target =
                "_blank";

            locationMapButton.rel =
                "noopener noreferrer";

        } else {

            locationMapButton.href = "#";


            locationMapButton.addEventListener(
                "click",
                (event) => {

                    event.preventDefault();

                    alert(
                        "لینک مسیر مراسم هنوز اضافه نشده است."
                    );

                }
            );

        }

    }


// =========================================
// =========================================
// =========================================
// STAGE 6 — RSVP
// GOOGLE SHEETS
// =========================================

const rsvpOptions =
    document.querySelectorAll(
        ".rsvp-option"
    );

const rsvpCompanions =
    document.getElementById(
        "rsvp-companions"
    );

const companionOptions =
    document.querySelectorAll(
        ".companion-options button"
    );

const rsvpSuccess =
    document.getElementById(
        "rsvp-success"
    );


// =========================================
// SAVE RSVP TO GOOGLE SHEETS
// =========================================

async function saveRSVP(
    response,
    companion = ""
) {

    try {

        // نام مهمان
        const guestNameInput =
            document.getElementById(
                "guest-name"
            );

        const guestName =
            guestNameInput
                ? guestNameInput.value.trim()
                : "";


        // کد دعوت
        const invitationCode =
            localStorage.getItem(
                "weddingInvitationCode"
            ) || "";


        // نوع دعوت
        const invitationType =
            localStorage.getItem(
                "weddingInvitationType"
            ) || "";


        // بررسی نام
        if (!guestName) {

            alert(
                "لطفاً ابتدا نام و نام خانوادگی خود را وارد کنید."
            );

            if (guestNameInput) {

                guestNameInput.focus();

            }

            return false;

        }


        // بررسی Google Apps Script
        if (
            !weddingConfig ||
            !weddingConfig.rsvpApiUrl
        ) {

            console.error(
                "RSVP API URL is missing."
            );

            alert(
                "اتصال ثبت دعوتنامه تنظیم نشده است."
            );

            return false;

        }


        // اطلاعات مهمان
        const data = {

            name:
                guestName,

            code:
                invitationCode,

            invitationType:
                invitationType,

            response:
                response,

            companion:
                companion

        };


        console.log(
            "Sending RSVP:",
            data
        );


        // ارسال به Google Sheets
   await fetch(
    weddingConfig.rsvpApiUrl,
    {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(data),
        keepalive: true
    }
);


        console.log(
            "RSVP sent successfully:",
            data
        );


        return true;


    } catch (error) {

        console.error(
            "RSVP error:",
            error
        );

        return false;

    }

}


// =========================================
// MAIN RSVP ANSWER
// =========================================

rsvpOptions.forEach(
    (option) => {

        option.addEventListener(
            "click",
            async (event) => {

                event.preventDefault();
                event.stopPropagation();

                // انتخاب ظاهری
                rsvpOptions.forEach(
                    (item) => {

                        item.classList.remove(
                            "selected"
                        );

                    }
                );


                option.classList.add(
                    "selected"
                );


                const response =
                    option.dataset.response;


                // =================================
                // YES
                // =================================

                if (
                    response === "yes"
                ) {

                    if (rsvpCompanions) {

                        rsvpCompanions.classList.add(
                            "visible"
                        );

                    }


                    if (rsvpSuccess) {

                        rsvpSuccess.classList.remove(
                            "visible"
                        );

                    }


                    // نوع دعوت
                    const invitationType =
                        localStorage.getItem(
                            "weddingInvitationType"
                        ) || "";


                    // اگر دعوت فقط برای خود مهمان است
                    if (
                        invitationType === "single"
                    ) {

                        const saved =
                            await saveRSVP(
                                "با افتخار می‌آیم",
                                "تنها"
                            );


                        if (
                            saved &&
                            rsvpSuccess
                        ) {

                            rsvpSuccess.classList.add(
                                "visible"
                            );

                        }

                    }

                }


                // =================================
                // NO
                // =================================

                else {

                    if (rsvpCompanions) {

                        rsvpCompanions.classList.remove(
                            "visible"
                        );

                    }


                    const saved =
                        await saveRSVP(
                            "متأسفانه نمی‌توانم حضور داشته باشم",
                            ""
                        );


                    if (
                        saved &&
                        rsvpSuccess
                    ) {

                        rsvpSuccess.classList.add(
                            "visible"
                        );

                    }

                }

            }
        );

    }
);


// =========================================
// COMPANION SELECTION
// =========================================

companionOptions.forEach(
    (option) => {

        option.addEventListener(
            "click",
            async (event) => {

                event.preventDefault();
                event.stopPropagation();

                companionOptions.forEach(
                    (item) => {

                        item.classList.remove(
                            "selected"
                        );

                    }
                );


                option.classList.add(
                    "selected"
                );


                const companion =
                    option.dataset.companion ||
                    option.textContent.trim();


                const saved =
                    await saveRSVP(
                        "با افتخار می‌آیم",
                        companion
                    );


                if (
                    saved &&
                    rsvpSuccess
                ) {

                    rsvpSuccess.classList.add(
                        "visible"
                    );

                }

            }
        );

    }
);
    // INVITATION CODE SYSTEM
    // =========================================

    const codeInput =
        document.getElementById(
            "invitation-code-input"
        );

    const codeButton =
        document.getElementById(
            "invitation-code-button"
        );

    const resultBox =
        document.getElementById(
            "invitation-code-result"
        );


    if (
        codeInput &&
        codeButton &&
        resultBox &&
        weddingConfig.invitationCodes
    ) {


        function checkInvitationCode() {

            let enteredCode =
                codeInput.value.trim();


            // تبدیل اعداد فارسی به انگلیسی
            enteredCode =
                enteredCode.replace(
                    /[۰-۹]/g,
                    digit =>
                        "۰۱۲۳۴۵۶۷۸۹"
                            .indexOf(digit)
                );


            resultBox.classList.remove(
                "success",
                "error"
            );


            // EMPTY
            if (!enteredCode) {

                resultBox.textContent =
                    "لطفاً کد دعوت خود را وارد کنید.";

                resultBox.classList.add(
                    "error"
                );

                return;

            }


            // FIND INVITATION
            const invitation =
                weddingConfig
                    .invitationCodes[
                        enteredCode
                    ];


            // INVALID
            if (!invitation) {

                resultBox.textContent =
                    "کد دعوت وارد شده صحیح نیست.";

                resultBox.classList.add(
                    "error"
                );

                codeInput.value = "";

                codeInput.focus();

                return;

            }


            // VALID
            resultBox.textContent =
                invitation.message;

            resultBox.classList.add(
                "success"
            );


            // SAVE
            localStorage.setItem(
                "weddingInvitationType",
                invitation.type
                );


            localStorage.setItem(
                "weddingInvitationCode",
                enteredCode
            );


            console.log(
                "Invitation type:",
                invitation.type
            );

        }


        // BUTTON
        codeButton.addEventListener(
            "click",
            checkInvitationCode
        );


        // ENTER
        codeInput.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key === "Enter"
                ) {

                    event.preventDefault();

                    checkInvitationCode();

                }

            }
        );

    }

});

// =========================================
// LUXURY SCROLL ANIMATION
// =========================================

const scrollRevealElements = document.querySelectorAll(
    ".wedding-details, " +
    ".wedding-timeline, " +
    ".story-photo, " +
    ".details-title, " +
    ".details-kicker, " +
    ".details-divider, " +
    ".wedding-date, " +
    ".details-message, " +
    ".countdown, " +
    ".timeline-title, " +
    ".timeline-divider, " +
    ".minimal-timeline, " +
    ".timeline-bottom-ornament"
);


const scrollObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    scrollObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15,

            rootMargin:
                "0px 0px -40px 0px"
        }
    );


scrollRevealElements.forEach(
    (element) => {

        element.classList.add(
            "scroll-reveal"
        );

        scrollObserver.observe(
            element
        );

    }
);
/* =====================================================
   🌸 REAL WEDDING PETAL RAIN
===================================================== */

const petalsContainer =
    document.getElementById("petals-container");


function createPetal() {

    if (!petalsContainer) return;


    const petal =
        document.createElement("div");


    petal.className =
        "real-petal";


    /* اندازه تصادفی */

    const size =
        Math.random() * 8 + 8;


    /* محل شروع */

    const left =
        Math.random() * 100;


    /* سرعت سقوط */

    const duration =
        Math.random() * 5 + 6;


    /* حرکت چپ و راست */

    const drift =
        (Math.random() * 160 - 80) + "px";


    /* چرخش */

    const rotation =
        Math.random() * 720 - 360;


    petal.style.left =
        left + "%";


    petal.style.width =
        size + "px";


    petal.style.height =
        size * 1.45 + "px";


    petal.style.setProperty(
        "--drift",
        drift
    );


    petal.style.setProperty(
        "--rotation",
        rotation + "deg"
    );


    petal.style.animationDuration =
        duration + "s, " +
        (Math.random() * 2 + 2) + "s";


    petalsContainer.appendChild(
        petal
    );


    setTimeout(() => {

        petal.remove();

    }, duration * 1000 + 1000);

}


/* =====================================================
   شروع بارش
===================================================== */

function startPetalRain() {


    /* گلبرگ اولیه */

    for (
        let i = 0;
        i < 25;
        i++
    ) {

        setTimeout(() => {

            createPetal();

        }, i * 120);

    }


    /* ادامه بارش */

    setInterval(() => {

        createPetal();

    }, 350);

}


/* اجرا */

startPetalRain();