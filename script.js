
const arrow = document.querySelector(".arrow");
const journeyBoard = document.querySelector(".journey-board");
const mainContent = document.querySelector(".main-content");

let isOpen = true;

arrow.addEventListener("click", () => {
    if (isOpen) {
        journeyBoard.style.transform = "translateX(-100%)";
        mainContent.style.marginLeft = "30px";
        arrow.textContent = "→";
    } else {
        journeyBoard.style.transform = "translateX(0)";
        mainContent.style.marginLeft = "280px";
        arrow.textContent = "←";
    }
    isOpen = !isOpen;
});

/* ================= JOURNEY ACTIVE STATE ================= */
const menuItems = document.querySelectorAll(".journey-board li");

menuItems.forEach(item => {
    item.addEventListener("click", () => {
        menuItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
    });
});



/* ================= ADD SUB THREAD ================= */
const subBtn = document.querySelector(".sub-btn");

if (subBtn) {
    subBtn.addEventListener("click", () => {
        const container = document.createElement("div");
        container.className = "input-row";

        container.innerHTML = `
            <div class="input-box">
                <label>Sub Thread</label>
                <input type="text" placeholder="Enter Text Here">
            </div>
            <div class="input-box">
                <label>Sub Interpretation</label>
                <input type="text" placeholder="Enter Text Here">
            </div>
        `;

        subBtn.before(container);
    });
}

/* ================= SUBMIT BUTTON VALIDATION ================= */
const submitBtn = document.querySelector(".submit-btn");

submitBtn.addEventListener("click", () => {
    const inputs = document.querySelectorAll("input, textarea");
    let isValid = true;

    inputs.forEach(input => {
        if (input.value.trim() === "") {
            input.style.border = "2px solid red";
            isValid = false;
        } else {
            input.style.border = "1px solid #ccc";
        }
    });

    if (!isValid) {
        alert("⚠️ Please fill all required fields before submitting.");
    } else {
        alert("✅ Task Submitted Successfully!");
    }
});

/* ================= SCROLL TO TOP ================= */
const scrollBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ================= CHARACTER COUNTER ================= */
document.querySelectorAll("textarea").forEach(textarea => {
    const counter = document.createElement("div");
    counter.style.textAlign = "right";
    counter.style.fontSize = "12px";
    counter.style.color = "#666";
    counter.textContent = "0 characters";

    textarea.after(counter);

    textarea.addEventListener("input", () => {
        counter.textContent = `${textarea.value.length} characters`;
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
    });
});

/* ================= VIDEO PLAYLIST ================= */
const mainVideo = document.getElementById("mainVideo");
document.querySelectorAll(".video-list button").forEach(btn => {
    btn.addEventListener("click", () => {
        const videoId = btn.dataset.video;
        mainVideo.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    });
});


/* ================= AUDIO UPLOAD ================= */
const audioInput = document.getElementById("audioInput");
const audioPlayer = document.getElementById("audioPlayer");

audioInput.addEventListener("change", () => {
    const file = audioInput.files[0];
    if (file) {
        audioPlayer.src = URL.createObjectURL(file);
    }
});


/* Thread collapse */
document.querySelectorAll(".thread-title").forEach(title => {
    title.addEventListener("click", () => {
        title.nextElementSibling.classList.toggle("hide");
    });
});

/* Add sub-thread */
document.querySelectorAll(".sub-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const inputs = btn.previousElementSibling.previousElementSibling;

        const newRow = document.createElement("div");
        newRow.className = "thread-inputs";
        newRow.innerHTML = `
            <div class="thread-box">
                <label>Sub Thread</label>
                <textarea placeholder="Enter Text Here"></textarea>
            </div>
            <div class="thread-box">
                <label>Sub Interpretation</label>
                <textarea placeholder="Enter Text Here"></textarea>
            </div>
        `;
        inputs.after(newRow);
    });
});


/* Accordion toggle */
document.querySelectorAll(".accordion-title").forEach(title => {
    title.addEventListener("click", () => {
        const content = title.nextElementSibling;
        content.style.display =
            content.style.display === "block" ? "none" : "block";
    });
});

const videoBox = document.getElementById("videoBox");

videoBox.addEventListener("click", () => {
    videoBox.innerHTML = `
        <iframe
            width="100%"
            height="250"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen>
        </iframe>
    `;
});
