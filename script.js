
const result = document.getElementById("result");
const previous = document.getElementById("previous");
const historyList = document.getElementById("history-list");

let history = JSON.parse(localStorage.getItem("calcHistory")) || [];

function appendValue(value) {
    if (result.value === "Error") {
        result.value = "0";
    }

    if (result.value === "0" && ![".", "%"].includes(value)) {
        result.value = value;
    } else {
        result.value += value;
    }
}

function clearDisplay() {
    result.value = "0";
    previous.innerText = "";
}

function deleteLast() {
    if (result.value === "Error") {
        result.value = "0";
        return;
    }

    result.value = result.value.slice(0, -1);

    if (result.value === "") {
        result.value = "0";
    }
}

function calculate() {
    try {
        let expression = result.value;

        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        let answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid");
        }

        answer = Number(answer.toPrecision(12));

        previous.innerText = expression + " =";

        history.unshift({
            expression: expression,
            answer: answer
        });

        localStorage.setItem(
            "calcHistory",
            JSON.stringify(history)
        );

        result.value = answer;
        showHistory();

    } catch (error) {
        result.value = "Error";
    }
}

function showHistory() {
    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.innerHTML =
            '<p class="empty">No calculations yet</p>';
        return;
    }

    history.forEach((item) => {
        const div = document.createElement("div");

        div.className = "history-item";

        const expression = document.createElement("p");
        expression.textContent = item.expression + " =";

        const answer = document.createElement("h3");
        answer.textContent = item.answer;

        div.appendChild(expression);
        div.appendChild(answer);

        div.onclick = function () {
            result.value = item.answer;
        };

        historyList.appendChild(div);
    });
}

function clearHistory() {
    history = [];

    localStorage.removeItem("calcHistory");

    showHistory();
}

showHistory();
