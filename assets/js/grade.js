const form = document.getElementById("grade-form");
const resetBtn = document.getElementById("reset-btn");
const feedbackBox = document.getElementById("feedback-box");
const resultPlaceholder = document.getElementById("result-placeholder");
const resultCard = document.getElementById("result-card");
const historyBody = document.getElementById("history-body");
const emptyHistoryRow = document.getElementById("empty-history-row");

function showMessage(text, isSuccess) {
    feedbackBox.textContent = text;
    feedbackBox.className = isSuccess
        ? "mb-6 p-4 rounded-lg text-sm font-medium bg-teal-100 text-teal-800"
        : "mb-6 p-4 rounded-lg text-sm font-medium bg-red-100 text-red-700";
}

function getGrade(score) {
    if (score >= 96) return { letter: "A", point: "4.00" };
    if (score >= 90) return { letter: "A-", point: "3.67" };
    if (score >= 86) return { letter: "B+", point: "3.33" };
    if (score >= 80) return { letter: "B", point: "3.00" };
    if (score >= 76) return { letter: "B-", point: "2.67" };
    if (score >= 70) return { letter: "C+", point: "2.33" };
    if (score >= 65) return { letter: "C", point: "2.00" };
    if (score >= 60) return { letter: "C-", point: "1.67" };
    if (score >= 55) return { letter: "D+", point: "1.33" };
    if (score >= 50) return { letter: "D", point: "1.00" };
    return { letter: "F", point: "0.00" };
}

function addHistory(name, nim, avg, letter, point) {
    if (emptyHistoryRow) emptyHistoryRow.remove();

    const row = document.createElement("tr");
    const cells = [
        { text: name, cls: "py-3 px-4 font-medium text-stone-800" },
        { text: nim, cls: "py-3 px-4" },
        { text: avg, cls: "py-3 px-4" },
        { text: letter, cls: "py-3 px-4 font-bold text-teal-700" },
        { text: point, cls: "py-3 px-4" }
    ];

    cells.forEach(function(item) {
        const td = document.createElement("td");
        td.className = item.cls;
        td.textContent = item.text;
        row.appendChild(td);
    });

    historyBody.prepend(row);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("student-name").value.trim();
    const nim = document.getElementById("student-nim").value.trim();
    const val1 = document.getElementById("score-1").value.trim();
    const val2 = document.getElementById("score-2").value.trim();
    const val3 = document.getElementById("score-3").value.trim();

    if (!name || !nim || val1 === "" || val2 === "" || val3 === "") {
        showMessage("Please fill in all fields before calculating.", false);
        return;
    }

    const s1 = Number(val1);
    const s2 = Number(val2);
    const s3 = Number(val3);

    if (isNaN(s1) || s1 < 0 || s1 > 100 ||
        isNaN(s2) || s2 < 0 || s2 > 100 ||
        isNaN(s3) || s3 < 0 || s3 > 100) {
        showMessage("Scores must be valid numbers between 0 and 100.", false);
        return;
    }

    const average = (s1 + s2 + s3) / 3;
    const averageText = average.toFixed(2);
    const grade = getGrade(Math.round(average));

    document.getElementById("res-name").textContent = name;
    document.getElementById("res-nim").textContent = nim;
    document.getElementById("res-avg").textContent = averageText;
    document.getElementById("res-letter").textContent = grade.letter;
    document.getElementById("res-point").textContent = grade.point;

    resultPlaceholder.classList.add("hidden");
    resultCard.classList.remove("hidden");

    addHistory(name, nim, averageText, grade.letter, grade.point);
    showMessage("Grade calculated successfully.", true);
});

resetBtn.addEventListener("click", function() {
    form.reset();
    feedbackBox.classList.add("hidden");
    resultCard.classList.add("hidden");
    resultPlaceholder.classList.remove("hidden");
});