// =========================
// Analyze Job Description
// =========================

async function analyzeJD() {

    const jd = document.getElementById("jobDescription").value.trim();

    if (jd === "") {

        alert("Please enter Job Description.");

        return;

    }

    document.getElementById("loading").innerHTML =
        "Analyzing Job Description...";

    try {

        const response = await fetch("/analyze-jd", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                job_description: jd
            })

        });

        const data = await response.json();

        document.getElementById("loading").innerHTML = "";

        if (!response.ok) {

            alert(data.error);

            return;

        }

        // Hide JD section
        document.getElementById("jdSection").style.display = "none";

        // Show Resume Upload
        document.getElementById("resumeSection").style.display = "block";

    }

    catch (error) {

        document.getElementById("loading").innerHTML = "";

        alert("Something went wrong.");

        console.log(error);

    }

}


// =========================
// Show Selected Resume Name
// =========================

const resumeInput = document.getElementById("resume");

resumeInput.addEventListener("change", function () {

    if (this.files.length === 0) {

        return;

    }

    const file = this.files[0];

    document.getElementById("selectedFile").innerHTML =
        "Selected File : " + file.name;

});
// =========================
// Upload Resume
// =========================

async function uploadResume() {

    const file = document.getElementById("resume").files[0];

    if (!file) {

        alert("Please select a Resume.");

        return;

    }

    document.getElementById("loading").innerHTML =
        "Analyzing Resume...";

    const formData = new FormData();

    formData.append("resume", file);

    try {

        const response = await fetch("/upload", {

            method: "POST",

            body: formData

        });

        const data = await response.json();

        document.getElementById("loading").innerHTML = "";

        if (!response.ok) {

            alert(data.error);

            return;

        }

        let matchingSkills = "";

        if (data.details.matching_skills) {

            data.details.matching_skills.forEach(skill => {

                matchingSkills +=
                    `<span class="skill green">${skill}</span>`;

            });

        }

        let missingSkills = "";

        if (data.details.missing_important_skills) {

            data.details.missing_important_skills.forEach(skill => {

                missingSkills +=
                    `<span class="skill red">${skill}</span>`;

            });

        }

        document.getElementById("result").innerHTML = `

<div class="result-card">

    <h2>${data.name}</h2>

    <p style="text-align:center;">
        ${data.email || ""}
    </p>

    <div class="score">
        ${data.score}%
    </div>

    <div class="progress">

        <div class="progress-bar"
             style="width:${data.score}%">
        </div>

    </div>

    <div class="grid">

        <div class="box">

            <h3>Matching Skills</h3>

            ${matchingSkills || "No Matching Skills"}

        </div>

        <div class="box">

            <h3>Missing Skills</h3>

            ${missingSkills || "No Missing Skills"}

        </div>

    </div>

    <div class="verdict">

        <h3>ATS Verdict</h3>

        <p>${data.details.verdict}</p>

    </div>

</div>

`;

    }

    catch (error) {

        document.getElementById("loading").innerHTML = "";

        alert("Something went wrong.");

        console.log(error);

    }

}
