

/* =========================================
   CUSTOM GEOMETRIC PARTICLE NAME ANIMATION
========================================= */

function startNameAnimation() {

    const canvas = document.getElementById("nameCanvas");

    if (!canvas) {
        console.error("Name canvas not found.");
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        console.error("Canvas is not supported.");
        return;
    }

    const width = 1000;
    const height = 150;

    // Hidden canvas used to create the letter shapes.
    const mask = document.createElement("canvas");
    mask.width = width;
    mask.height = height;

    const maskCtx = mask.getContext("2d");

    /*
       Each letter is constructed from custom
       geometric polygon shapes.

       These are not ordinary font characters.
    */

    const glyphs = {

        A: [
            [[5,110],[27,0],[43,0],[65,110],
             [49,110],[42,73],[28,73],[21,110]]
        ],

        N: [
            [[5,110],[5,0],[22,0],[55,76],
             [55,0],[72,0],[72,110],[55,110],
             [22,34],[22,110]]
        ],

        U: [
            [[5,0],[22,0],[22,78],[30,94],
             [47,94],[55,78],[55,0],[72,0],
             [72,84],[58,110],[19,110],[5,84]]
        ],

        J: [
            [[48,0],[72,0],[72,82],[59,105],
             [43,110],[20,110],[5,95],[5,77],
             [22,77],[22,88],[30,95],[43,95],
             [48,88]]
        ],

        S: [
            [[65,10],[55,0],[18,0],[5,15],
             [5,40],[17,52],[52,60],[55,67],
             [55,82],[48,94],[22,94],[15,85],
             [0,98],[14,110],[55,110],[72,92],
             [72,63],[58,49],[24,42],[22,35],
             [22,23],[29,16],[53,16]]
        ],

        H: [
            [[5,0],[22,0],[22,45],[55,45],
             [55,0],[72,0],[72,110],[55,110],
             [55,62],[22,62],[22,110],[5,110]]
        ],

        I: [
            [[5,0],[72,0],[72,16],[47,16],
             [47,94],[72,94],[72,110],[5,110],
             [5,94],[30,94],[30,16],[5,16]]
        ],

        D: [
            [[5,0],[43,0],[61,15],[72,35],
             [72,75],[61,95],[43,110],[5,110],
             [5,94],[40,94],[53,82],[55,70],
             [55,40],[53,28],[40,16],[5,16]]
        ],

        E: [
            [[5,0],[72,0],[72,16],[22,16],
             [22,45],[63,45],[63,62],[22,62],
             [22,94],[72,94],[72,110],[5,110]]
        ]
    };

    // Draw the custom letters onto the hidden canvas.
    // maskCtx.fillStyle = "#ffffff";
maskCtx.strokeStyle = "#ffffff";
maskCtx.lineWidth = 3;
maskCtx.lineJoin = "miter";
maskCtx.lineCap = "butt";


    let x = 82;
    const y = 20;

    const spacing = 12;

    const name = "ANUJ SHINDE";

    for (const character of name) {

        if (character === " ") {
            x += 38;
            continue;
        }

        const shapes = glyphs[character];

        if (!shapes) continue;

        for (const polygon of shapes) {

            maskCtx.beginPath();

            maskCtx.moveTo(
                x + polygon[0][0],
                y + polygon[0][1]
            );

            for (let i = 1; i < polygon.length; i++) {

                maskCtx.lineTo(
                    x + polygon[i][0],
                    y + polygon[i][1]
                );
            }

            maskCtx.closePath();
         
            maskCtx.stroke();
        }

        x += 72 + spacing;
    }

    // Read the letter shapes and create particles.
    const pixels = maskCtx.getImageData(
        0, 0, width, height
    ).data;

    const particles = [];

    for (let py = 0; py < height; py += 3) {

        for (let px = 0; px < width; px += 3) {

            const index = (py * width + px) * 4;

            if (pixels[index + 3] > 120) {

                particles.push({

                    startX: Math.random() * width,
                    startY: Math.random() * height,

                    targetX: px,
                    targetY: py,

                    delay: Math.random() * 0.18
                });
            }
        }
    }

    // Particle formation settings.
    const duration = 8000;

    let startTime = null;

    function animate(timestamp) {

        if (startTime === null) {
            startTime = timestamp;
        }

        const elapsed = timestamp - startTime;

        const overallProgress = Math.min(
            elapsed / duration, 1
        );

        ctx.clearRect(0, 0, width, height);

        ctx.fillStyle = "#00E5FF";
        ctx.shadowColor = "#00E5FF";
        
        ctx.shadowBlur = 10;

        for (const particle of particles) {

            // Give each particle a slightly different start.
            const progress = Math.max(
                0,
                Math.min(
                    1,
                    (overallProgress - particle.delay) /
                    (1 - particle.delay)
                )
            );

            // Smooth movement towards the letter shapes.
            const eased = 1 - Math.pow(1 - progress, 3);

            const currentX =
                particle.startX +
                (particle.targetX - particle.startX) * eased;

            const currentY =
                particle.startY +
                (particle.targetY - particle.startY) * eased;

            // Subtle glow variation after formation.
            ctx.globalAlpha = progress < 1
                ? 1
                : 0.78 + 0.22 * (
                    0.5 + 0.5 * Math.sin(
                        timestamp / 550 + particle.targetX * 0.025
                    )
                );

            ctx.beginPath();

            ctx.arc(
                currentX,
                currentY,
                1.45,
                0,
                Math.PI * 2
            );

            ctx.fill();
        }

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;

        // Continue the subtle glow animation.
        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
}


/* =========================================
   EXISTING PROFILE INTRODUCTION
========================================= */

const profileDescription =
    "Hello there! I'm Anuj Shinde, a Full Stack Developer currently pursing Bachelor of Technology in Computer Engineering at Bharati Vidyapeeth University Pune, India. I'm passionate about building meaningful digital experiences, exploring emerging technologies, and turning creative ideas into practical solutions.";

const profileText = document.getElementById("profileText");

let characterIndex = 0;

function typeProfile() {

    if (
        profileText &&
        characterIndex < profileDescription.length
    ) {

        profileText.textContent +=
            profileDescription.charAt(characterIndex);

        characterIndex++;

        setTimeout(typeProfile, 70);
    }
}

// Keep your existing introduction timing.
setTimeout(typeProfile, 15000);


/* =========================================
   LOADER AND NAME ANIMATION
========================================= */

/* =========================================
   LOADER AND NAME ANIMATION
========================================= */

window.addEventListener("load", function() {

    // Keep loader visible for 5 seconds.
    setTimeout(function() {

        // Hide initialization screen.
        document
            .querySelector(".loader-screen")
            .classList.add("hide-loader");

        // Wait for loader fade-out.
        setTimeout(function() {

            // Show AI assistant.
            document
                .querySelector(".ai-assistant")
                .classList.add("show-assistant");

            // Show navigation button.
            document
                .getElementById("navToggle")
                .classList.add("nav-visible");

            // Start name animation.
            startNameAnimation();

            // Start profile terminal animation simultaneously.
            document
                .getElementById("profileTerminal")
                .classList.add("boot-start");

        }, 550);

    }, 5000);

});




/* =========================================
   PORTFOLIO NAVIGATION CONTROLS
========================================= */

const portfolioNavigation =
    document.getElementById("portfolioNavigation");

const navToggle =
    document.getElementById("navToggle");

const navClose =
    document.getElementById("navClose");


function openNavigation() {

    portfolioNavigation.classList.add("nav-open");

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        link.style.animation = "none";
    });

    void portfolioNavigation.offsetWidth;

    navLinks.forEach(link => {
        link.style.animation = "";
    });

}


// OPEN
navToggle.addEventListener("click", openNavigation);


// CLOSE ONLY THROUGH CROSS
navClose.addEventListener("click", function() {

    portfolioNavigation.classList.remove("nav-open");

});





/* =========================================
   CUSTOM COMMAND LINE CURSOR
========================================= */

const commandInput = document.getElementById("commandInput");

const customCursor = document.querySelector(".custom-cursor");

const cursorCanvas = document.createElement("canvas");

const cursorContext = cursorCanvas.getContext("2d");


function updateCommandCursor() {

    if (!commandInput || !customCursor) return;

    const textBeforeCursor = commandInput.value.substring(
        0,
        commandInput.selectionStart
    );

    // Measure actual text width using input font.
    const inputStyle = window.getComputedStyle(commandInput);

    cursorContext.font = inputStyle.font;

    const textWidth = cursorContext.measureText(
        textBeforeCursor
    ).width;

    // Move cyan cursor after the typed text.
    customCursor.style.left = `${textWidth}px`;
}


// Update while typing.
commandInput.addEventListener("input", updateCommandCursor);

// Update when cursor position changes.
commandInput.addEventListener("click", updateCommandCursor);

commandInput.addEventListener("keyup", updateCommandCursor);

commandInput.addEventListener("keydown", function() {

    requestAnimationFrame(updateCommandCursor);

});

// Initial cursor position.
updateCommandCursor();


//3d screen rotate terminal

/* =========================================
   PROFILE TERMINAL - 3D ROTATION CONTROL
========================================= */
/*
const profileRotationWrapper =
    document.querySelector(".profile-rotation-wrapper");


if (profileRotationWrapper) {

    // Check whether the cursor is over an excluded element.
    function isExcludedArea(target) {

        return target instanceof Element &&
            target.closest(
                ".profile-container, .social-buttons, .social-btn"
            );

    }*/
   
/* =========================================
   PROFILE TERMINAL - 3D ROTATION CONTROL
========================================= */

const profileSection = document.querySelector(".profile-section");

const profileRotationWrapper =
    document.querySelector(".profile-rotation-wrapper");

if (profileSection && profileRotationWrapper) {

    profileSection.addEventListener("pointerenter", function(event) {
        if (event.pointerType === "touch") return;

        profileRotationWrapper.classList.add("is-rotating");
    });

    profileSection.addEventListener("pointerleave", function(event) {
        if (event.pointerType === "touch") return;

        profileRotationWrapper.classList.remove("is-rotating");
    });

    // TOUCH SUPPORT
    profileSection.addEventListener("pointerdown", function(event) {
        if (event.pointerType === "touch") {
            profileRotationWrapper.classList.add("is-rotating");
        }
    });

    window.addEventListener("pointerup", function(event) {
        if (event.pointerType === "touch") {
            profileRotationWrapper.classList.remove("is-rotating");
        }
    });

    window.addEventListener("pointercancel", function(event) {
        if (event.pointerType === "touch") {
            profileRotationWrapper.classList.remove("is-rotating");
        }
    });
}
   











/*button control*/
/* =========================================
   NAVIGATION BUTTON ACTIONS
========================================= */

const navLinks = document.querySelectorAll(".nav-link");

const terminalOutput = document.getElementById("terminalOutput");

const actionLoader = document.getElementById("actionLoader");

const actionLoaderText = actionLoader.querySelector(".action-loader-text");

function showAboutOutput() {

    const output = document.createElement("div");
    output.classList.add("terminal-output-entry");

    function addLine(className, text) {
        const line = document.createElement("div");
        line.classList.add(className);
        line.textContent = text;
        output.appendChild(line);
    }

    function addInfo(label, description) {
        const line = document.createElement("div");
        line.classList.add("about-info");

        const heading = document.createElement("span");
        heading.classList.add("about-label");
        heading.textContent = label;

        const value = document.createElement("span");
        value.classList.add("about-description");
        value.textContent = description;

        line.append(heading, value);
        output.appendChild(line);
    }

   // addLine("about-command", "> about");
   const command = document.createElement("div");
command.classList.add("about-command");

const symbol = document.createElement("span");
symbol.classList.add("about-symbol");
symbol.textContent = ">";

const commandText = document.createElement("span");
commandText.classList.add("about-text");
commandText.textContent = " About";

command.append(symbol, commandText);
output.appendChild(command);
    addLine("about-name", "Anuj Shinde");
    addLine("about-role", "Full Stack Engineer");

    addInfo("University  : ", "Bharati Vidyapeeth University");
    addInfo("Location    : ", "Pune, India");

    addInfo(
        "Domains     : ",
        "Backend Engineering, Full Stack Development, Frontend (Web) Development"
    );

    addInfo("Exploring   : ","BackEnd Fundamentals, Problem Solving, AI Integrations, Gen AI");

    addInfo("Work Status : ", "Internships, Full-Time from (Aug 2029)");
    addInfo("Experience  : ", "1 yr, 2 roles across Fullstack");

    terminalOutput.appendChild(output);
}


function showProjectsOutput() {

    const output = document.createElement("div");
    output.classList.add("terminal-output-entry");

    function addProjectLine(className, text) {
        const line = document.createElement("div");
        line.classList.add(className);
        line.textContent = text;
        output.appendChild(line);
    }

    function addProjectInfo(label, description) {

        const line = document.createElement("div");
        line.classList.add("project-info");

        const heading = document.createElement("span");
        heading.classList.add("project-label");
        heading.textContent = label;

        const value = document.createElement("span");
        value.classList.add("project-description");
        value.textContent = description;

        line.append(heading, value);
        output.appendChild(line);
    }

    // PROJECT COMMAND
    const command = document.createElement("div");
    command.classList.add("project-command");

    const symbol = document.createElement("span");
    symbol.classList.add("project-symbol");
    symbol.textContent = ">";

    const commandText = document.createElement("span");
    commandText.classList.add("project-text");
    commandText.textContent = " Projects";

    command.append(symbol, commandText);
    output.appendChild(command);

    // PROJECT DETAILS
    addProjectLine("project-name", "ChargeOn");

    addProjectLine(
        "project-subtitle",
        "AI Powered EV Charging Platform"
    );

    addProjectLine(
        "project-description-block",
        "An AI powered EV charging platform that connects EV owners with mobile charging buses, offering a flexible alternative to static charging stations."
    );

    addProjectLine(
        "project-description-block",
        "It features Owner, Driver and Admin roles for booking coordination and operations."
    );

    addProjectInfo(
        "Tech Stack : ",
        "JavaFX, Core Java, Firebase, Cloudinary, Groq API, Gluon Maps"
    );

    const visitLine = document.createElement("div");
visitLine.classList.add("project-info");

const visitLabel = document.createElement("span");
visitLabel.classList.add("project-label");
visitLabel.textContent = "Visit : ";

const githubLink = document.createElement("a");
githubLink.classList.add("project-link");
githubLink.textContent = "GitHub";
githubLink.href = "https://github.com/heresanuj/ChargeOn";
githubLink.target = "_blank";
githubLink.rel = "noopener noreferrer";

visitLine.append(visitLabel, githubLink);
output.appendChild(visitLine);

    terminalOutput.appendChild(output);

}


function showSkillsOutput() {

    const output = document.createElement("div");
    output.classList.add("terminal-output-entry");

    function addSkillInfo(label, description) {

        const line = document.createElement("div");
        line.classList.add("skill-info");

        const heading = document.createElement("span");
        heading.classList.add("skill-label");
        heading.textContent = label;

        const value = document.createElement("span");
        value.classList.add("skill-description");
        value.textContent = description;

        line.append(heading, value);
        output.appendChild(line);
    }

    // SKILLS COMMAND
    const command = document.createElement("div");
    command.classList.add("skill-command");

    const symbol = document.createElement("span");
    symbol.classList.add("skill-symbol");
    symbol.textContent = ">";

    const commandText = document.createElement("span");
    commandText.classList.add("skill-text");
    commandText.textContent = " Skills";

    command.append(symbol, commandText);
    output.appendChild(command);

    // SKILLS DETAILS
    addSkillInfo("Frontend  : ", "JavaFX, HTML, CSS, Tailwind CSS,React.JS,JavaScript");

    addSkillInfo("Backend   : ", "Core Java, Spring Boot, Spring AI");

    addSkillInfo("Database  : ", "MYSQL");

    addSkillInfo("Tools     : ", "Firebase, Linux, Git/GitHub");

    terminalOutput.appendChild(output);
}




function showExperienceOutput() {

    const output = document.createElement("div");
    output.classList.add("terminal-output-entry");

    function addExperienceLine(className, text) {
        const line = document.createElement("div");
        line.classList.add(className);
        line.textContent = text;
        output.appendChild(line);
    }

    function addExperienceInfo(label, description) {

        const line = document.createElement("div");
        line.classList.add("experience-info");

        const heading = document.createElement("span");
        heading.classList.add("experience-label");
        heading.textContent = label;

        const value = document.createElement("span");
        value.classList.add("experience-description");
        value.textContent = description;

        line.append(heading, value);
        output.appendChild(line);
    }

    // EXPERIENCE COMMAND
    const command = document.createElement("div");
    command.classList.add("experience-command");

    const symbol = document.createElement("span");
    symbol.classList.add("experience-symbol");
    symbol.textContent = ">";

    const commandText = document.createElement("span");
    commandText.classList.add("experience-text");
    commandText.textContent = " Experience";

    command.append(symbol, commandText);
    output.appendChild(command);

    // FIRST EXPERIENCE
    addExperienceLine("experience-name", "Incubators Systems");

    addExperienceLine(
        "experience-role",
        "Java Development Intern"
    );

    addExperienceInfo(
        "Duration : ",
        "July 2026 – September 2026"
    );

    addExperienceLine("experience-focus", "Focus Areas:");

    addExperienceLine(
        "experience-detail",
        "• Java application development and maintenance."
    );

    addExperienceLine(
        "experience-detail",
        "• Working with REST APIs and database operations."
    );

    addExperienceLine(
        "experience-detail",
        "• Writing, testing and debugging Java code."
    );

    addExperienceLine(
        "experience-detail",
        "• SQL queries and relational database management."
    );

    addExperienceLine(
        "experience-detail",
        "• Code reviews, documentation and collaborative development."
    );

    // SECOND EXPERIENCE
    output.lastElementChild.style.marginBottom = "30px";
    addExperienceLine(
        "experience-role",
        "Java Full Stack Development Intern"
    );

    addExperienceInfo(
        "Duration : ",
        "November 2026 – April 2027"
    );

    addExperienceLine("experience-focus", "Focus Areas:");

    addExperienceLine(
        "experience-detail",
        "• Developing responsive frontend interfaces using HTML, CSS, JavaScript and React."
    );

    addExperienceLine(
        "experience-detail",
        "• Building backend applications and REST APIs using Java and Spring Boot."
    );

    addExperienceLine(
        "experience-detail",
        "• Database design, SQL queries and CRUD operations using MySQL."
    );

    addExperienceLine(
        "experience-detail",
        "• Integrating frontend applications with backend services."
    );

    addExperienceLine(
        "experience-detail",
        "• Debugging, testing and version control using Git and GitHub."
    );

    terminalOutput.appendChild(output);
}


function showHelpOutput() {

    const output = document.createElement("div");
    output.classList.add("terminal-output-entry");

    const command = document.createElement("div");
    command.classList.add("help-command");
    const symbol = document.createElement("span");
symbol.classList.add("help-symbol");
symbol.textContent = ">";

const commandText = document.createElement("span");
commandText.classList.add("help-command-text");
commandText.textContent = " help";

command.append(symbol, commandText);

    output.appendChild(command);

    const heading = document.createElement("div");
    heading.classList.add("help-heading");
    heading.textContent = "AVAILABLE COMMANDS";

    output.appendChild(heading);

    terminalCommands.forEach(function(item) {

        const line = document.createElement("div");
        line.classList.add("help-list");

        line.textContent = `  ${item}`;

        output.appendChild(line);

    });

    terminalOutput.appendChild(output);
}


function showDateOutput() {

    const output = document.createElement("div");
    output.classList.add("terminal-output-entry");

    const command = document.createElement("div");
    command.classList.add("date-command");

    const symbol = document.createElement("span");
    symbol.classList.add("date-symbol");
    symbol.textContent = ">";

    const commandText = document.createElement("span");
    commandText.classList.add("date-command-text");
    commandText.textContent = " date";

    command.append(symbol, commandText);
    output.appendChild(command);

    const currentDate = new Date();

    const formattedDate = currentDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    const formattedTime = currentDate.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    const dateInfo = document.createElement("div");
    dateInfo.classList.add("date-info");

    const dateLabel = document.createElement("span");
    dateLabel.classList.add("date-label");
    dateLabel.textContent = "Date: ";

    const dateValue = document.createElement("span");
    dateValue.classList.add("date-value");
    dateValue.textContent = formattedDate;

    dateInfo.append(dateLabel, dateValue);
    output.appendChild(dateInfo);

    const timeInfo = document.createElement("div");
    timeInfo.classList.add("date-info");

    const timeLabel = document.createElement("span");
    timeLabel.classList.add("date-label");
    timeLabel.textContent = "Time: ";

    const timeValue = document.createElement("span");
    timeValue.classList.add("date-value");
    timeValue.textContent = formattedTime;

    timeInfo.append(timeLabel, timeValue);
    output.appendChild(timeInfo);

    terminalOutput.appendChild(output);
}



function runProjectsAction() {

    // Hide navigation.
    portfolioNavigation.classList.remove("nav-open");

    // Reset and start loader.
    actionLoader.classList.remove("active");

    void actionLoader.offsetWidth;

    actionLoaderText.textContent = "DISPLAYING PROJECTS...";

    actionLoader.classList.add("active");

    // Finish after 4 seconds.
    setTimeout(function() {

        actionLoader.classList.remove("active");

        showProjectsOutput();

    }, 4000);

}


function runSkillsAction() {

    // Hide navigation.
    portfolioNavigation.classList.remove("nav-open");

    // Reset and start loader.
    actionLoader.classList.remove("active");

    void actionLoader.offsetWidth;

    actionLoaderText.textContent = "DISPLAYING SKILLS...";

    actionLoader.classList.add("active");

    // Finish after 4 seconds.
    setTimeout(function() {

        actionLoader.classList.remove("active");

        showSkillsOutput();

    }, 4000);

}


function runExperienceAction() {

    // Hide navigation.
    portfolioNavigation.classList.remove("nav-open");

    // Start loader animation.
    actionLoader.classList.remove("active");

    void actionLoader.offsetWidth;

    actionLoaderText.textContent = "RUNNING EXPERIENCE...";

    actionLoader.classList.add("active");

    // Finish after four seconds.
    setTimeout(function() {

        actionLoader.classList.remove("active");

        showExperienceOutput();

    }, 4000);

}







function runResumeAction() {

    // Hide navigation.
    portfolioNavigation.classList.remove("nav-open");

    // Start loader animation.
    actionLoader.classList.remove("active");

    void actionLoader.offsetWidth;

    actionLoaderText.textContent = "FETCHING RESUME...";

    actionLoader.classList.add("active");

    // Finish after four seconds.
    setTimeout(function() {

        // Stop animation.
        actionLoader.classList.remove("active");

        // Open resume in a new tab.
        window.open("./resources/pdf/resume.pdf", "_blank");

    }, 4000);

}













function runMailAction() {

    // Hide navigation.
    portfolioNavigation.classList.remove("nav-open");

    // Start loader animation.
    actionLoader.classList.remove("active");

    void actionLoader.offsetWidth;

    actionLoaderText.textContent = "PREPARING MAIL...";

    actionLoader.classList.add("active");

    // Finish after four seconds.
    setTimeout(function() {

        // Stop animation.
        actionLoader.classList.remove("active");

        // Open Gmail compose in a new tab.
        window.open(
            "https://mail.google.com/mail/?view=cm&fs=1&to=heresanuj@gmail.com",
            "_blank"
        );

    }, 4000);

}


function runHackAction() {

    startHackAnimation();

}

function runRebootAction() {

    startRebootAnimation();

}


function runAboutAction() {

    // Hide navigation.
    portfolioNavigation.classList.remove("nav-open");

    // Start loader animation.
    actionLoader.classList.remove("active");

    void actionLoader.offsetWidth;
    actionLoaderText.textContent = "RUNNING ABOUT...";
    actionLoader.classList.add("active");

    // Finish animation after one second.
    setTimeout(function() {

        // Stop animation.
        actionLoader.classList.remove("active");

        // Display ABOUT information.
        showAboutOutput();

    }, 4000);

   

}


// ABOUT BUTTON

navLinks.forEach(function(button) {

    const buttonName = button.textContent.trim();

    if (buttonName === "ABOUT") {
        button.addEventListener("click", runAboutAction);
    }

    if (buttonName === "PROJECTS") {
        button.addEventListener("click", runProjectsAction);
    }

    if (buttonName === "SKILLS") {
    button.addEventListener("click", runSkillsAction);
    }
    if (buttonName === "EXPERIENCE") {
    button.addEventListener("click", runExperienceAction);
}
    if (buttonName === "RESUME") {
    button.addEventListener("click", runResumeAction);
}
});


/* =========================================
   TERMINAL COMMAND SYSTEM
========================================= */

// All available terminal commands.
const terminalCommands = [
    "about",
    "resume",
    "projects",
    "skills",
    "experience",
    "leetcode",
    "linkedin",
    "github",
    "mail", 
    "hack",
    "reboot", 
    "instagram",
    "date",
    "help"
];

// Command history.
let commandHistory = [];
let historyIndex = 0;


/* =========================================
   TERMINAL KEYBOARD CONTROLS
========================================= */

commandInput.addEventListener("keydown", function(event) {

    // TAB AUTOCOMPLETE
    if (event.key === "Tab") {

        event.preventDefault();

        const typedCommand = commandInput.value.trim().toLowerCase();

        const matchingCommands = terminalCommands.filter(function(command) {
            return command.startsWith(typedCommand);
        });

        if (matchingCommands.length === 1) {

            commandInput.value = matchingCommands[0];

            updateCommandCursor();
        }

        return;
    }

    // CLEAR TERMINAL - CTRL + L
if (event.ctrlKey && event.key.toLowerCase() === "l") {

    event.preventDefault();

    // Clear all previously displayed terminal output.
    terminalOutput.innerHTML = "";

    return;
}





    // COMMAND HISTORY - CTRL + UP
    if (event.ctrlKey && event.key === "ArrowUp") {

        event.preventDefault();

        if (historyIndex > 0) {

            historyIndex--;

            commandInput.value = commandHistory[historyIndex];

            updateCommandCursor();
        }

        return;
    }


    // EXECUTE COMMAND - ENTER
    if (event.key === "Enter") {

        const command = commandInput.value.trim().toLowerCase();

        // Save non-empty commands in history.
        if (command !== "") {

            commandHistory.push(command);

            historyIndex = commandHistory.length;
        }

        // Clear command strip.
        commandInput.value = "";

        updateCommandCursor();

        // Execute matching command.
        switch (command) {

            case "about":
                runAboutAction();
                break;

            case "resume":
                runResumeAction();
                break;

            case "projects":
                runProjectsAction();
                break;

            case "skills":
                runSkillsAction();
                break;

            case "experience":
                runExperienceAction();
                break;
            
            case "mail":
                runMailAction();
                break;

            case "hack":
                runHackAction();
                break;

            case "reboot":
                runRebootAction();
                break;

            case "date":
                showDateOutput();
                break;

            case "leetcode":
               window.open("https://leetcode.com/u/heresanuj/", "_blank", "noopener,noreferrer");
               break;

            case "linkedin":
               window.open("https://www.linkedin.com/in/heresanuj/", "_blank", "noopener,noreferrer");
               break;

            case "github":
                window.open("https://github.com/heresanuj/", "_blank", "noopener,noreferrer");
                break;

            case "instagram":
                window.open("https://www.instagram.com/heresanuj/", "_blank", "noopener,noreferrer");
                break;

            case "help":
                showHelpOutput();
                break;

             default:

             if (command !== "") {

                    const output = document.createElement("div");

                    output.classList.add("terminal-output-entry");

                    const enteredCommand = document.createElement("div");

                    enteredCommand.classList.add("invalid-command");
                   // enteredCommand.textContent = `> ${command}`;
                   const commandSymbol = document.createElement("span");
                   commandSymbol.classList.add("invalid-command-symbol");
                   commandSymbol.textContent = ">";

                   const commandText = document.createElement("span");
                   commandText.classList.add("invalid-command");
                   commandText.textContent = ` ${command}`;

                   enteredCommand.append(commandSymbol, commandText);

                    const errorMessage = document.createElement("div");

                    errorMessage.classList.add("command-error");

                errorMessage.textContent =
                "bash: Invalid Command Entered. Please type 'help' to see available commands.";

                    output.append(enteredCommand, errorMessage);

                    terminalOutput.appendChild(output);

                }

                break;

        }

    }

});


// Reset history position when the user starts typing.
commandInput.addEventListener("input", function() {

    historyIndex = commandHistory.length;

});

// MOBILE COMMAND HISTORY - DOUBLE TAP
let lastTapTime = 0;

commandInput.addEventListener("touchend", function() {

    const currentTime = Date.now();

    if (currentTime - lastTapTime < 350) {

        if (historyIndex > 0) {

            historyIndex--;

            commandInput.value = commandHistory[historyIndex];

            updateCommandCursor();
        }

    }

    lastTapTime = currentTime;

});





/* =========================================
   PROFILE IMAGE - TAP FLIP
========================================= */

const profileImage = document.querySelector(".profileimg");

if (profileImage) {

    profileImage.addEventListener("click", function() {

        profileImage.classList.toggle("is-flipped");

    });

}


