(function () {
	"use strict";

		const questions = [
		{
			question: "What does HTML stand for",
			options: ["HyperText Markup Language", "Hyper Transfer Markup Language", "HyperText Makeup Language", "I don't know"],
			answer: 0
		},
		{
			question: "What is the language used to style the presentation of websites",
			options: ["HTML", "Javascript", "CSS", "Once again no clue"],
			answer: 2
		},
		{
			question: "Parts of HTML that are used to structure code",
			options: ["Attributes", "Selectors", "Flexbox", "Elements"],
			answer: 3
		},
		{
			question: "What element makes text appear bold",
			options: ["<bold>", "<b>", "<ul>", "<i>"],
			answer: 1
		},
		{
			question: "What does CSS stand for",
			options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Styling System"],
			answer: 1
		},
		{
			question: "What do CSS selectors do?",
			options: ["Target HTML elements and apply styles to them", "Sort the elements", "Give additional instructions to layout", "Make text larger"],
			answer: 0
		},
		{
			question: "What year did HTML 1.0 Release",
			options: ["1992", "1993", "1985", "1994"],
			answer: 1
		},
		{
			question: "Why was HTML5 not made by W3C and by WHATWG instead",
			options: ["Laziness", "Legal Issues", "Because basic HTML was no longer being supported in favor of XHTML", "W3C no longer was around"],
			answer: 2
		},
		{
			question: "What is Flexbox used for",
			options: ["Font Scaling", "Running out of wrong answer ideas", "It is a layout model used for arranging items", "Form Validation"],
			answer: 2
		},
		{
			question: "What do HTML attributes do?",
			options: ["Provide information on the element and define it's behavior", "Change appearance and functionality of element", "Change the size of text", "All of the Above"],
			answer: 3
		}
	];

	function shuffleOptions(options) {
		const items = options.map((option, originalIndex) => ({ option, originalIndex }));
		for (let i = items.length - 1; i > 0; i -= 1) {
			const j = Math.floor(Math.random() * (i + 1));
			[items[i], items[j]] = [items[j], items[i]];
		}
		return items;
	}

	function startQuiz() {
		const existingApp = document.getElementById("javascript-quiz");
		const host = existingApp?.parentElement ||
			document.getElementById("quiz-app") ||
			document.getElementById("quiz") ||
			document.getElementById("quiz-container") ||
			document.querySelector("[data-quiz]") ||
			document.querySelector("main") ||
			document.body;
		const app = existingApp || document.createElement("section");
		if (!existingApp) {
			app.id = "javascript-quiz";
			app.setAttribute("aria-labelledby", "quiz-title");
			app.style.cssText = "max-width:680px;margin:2rem auto;padding:1.5rem;font:1rem/1.5 system-ui,sans-serif;color:#172033;background:#fff;border:1px solid #d8deea;border-radius:12px;box-shadow:0 4px 18px #17203312";
			host.appendChild(app);
		} else {
			app.setAttribute("aria-labelledby", "quiz-title");
			app.style.cssText = "max-width:680px;margin:2rem auto;padding:1.5rem;font:1rem/1.5 system-ui,sans-serif;color:#172033;background:#fff;border:1px solid #d8deea;border-radius:12px;box-shadow:0 4px 18px #17203312";
		}

		let current = 0;
		let score = 0;
		let selected = null;

		function renderQuestion() {
			const item = questions[current];
			app.replaceChildren();

			const title = document.createElement("h1");
			title.id = "quiz-title";
			title.textContent = "JavaScript Fundamentals Quiz";
			title.style.cssText = "margin:0 0 .5rem;font-size:1.6rem";

			const progress = document.createElement("p");
			progress.textContent = `Question ${current + 1} of ${questions.length}`;
			progress.setAttribute("aria-live", "polite");
			progress.style.cssText = "margin:.25rem 0 1rem;color:#4b5563";

			const progressBar = document.createElement("progress");
			progressBar.max = questions.length;
			progressBar.value = current + 1;
			progressBar.setAttribute("aria-label", "Quiz progress");
			progressBar.style.cssText = "width:100%;height:.65rem;margin-bottom:1rem;accent-color:#3157c8";

			const form = document.createElement("fieldset");
			form.style.cssText = "margin:0;padding:0;border:0";
			const legend = document.createElement("legend");
			legend.textContent = item.question;
			legend.style.cssText = "margin-bottom:.75rem;font-weight:700;font-size:1.1rem";
			form.appendChild(legend);

			const options = document.createElement("div");
			options.style.cssText = "display:grid;gap:.6rem";
			const shuffledOptions = shuffleOptions(item.options);
			const optionLabels = ["a", "b", "c", "d"];

			shuffledOptions.forEach(({ option, originalIndex }, index) => {
				const label = document.createElement("label");
				label.style.cssText = "display:flex;align-items:flex-start;gap:.6rem;padding:.7rem;border:1px solid #cbd3e1;border-radius:8px;cursor:pointer";
				const input = document.createElement("input");
				input.type = "radio";
				input.name = "quiz-answer";
				input.value = String(index);
				input.style.marginTop = ".25rem";
				input.addEventListener("change", () => {
					selected = originalIndex;
					nextButton.disabled = false;
				});
				label.append(input, document.createTextNode(`${optionLabels[index]}) ${option}`));
				options.appendChild(label);
			});

			const footer = document.createElement("div");
			footer.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-top:1.25rem";
			const status = document.createElement("p");
			status.textContent = "Select an answer to continue.";
			status.style.cssText = "margin:0;color:#4b5563";
			const nextButton = document.createElement("button");
			nextButton.type = "button";
			nextButton.textContent = current === questions.length - 1 ? "Finish quiz" : "Next question";
			nextButton.disabled = true;
			nextButton.style.cssText = "padding:.65rem 1rem;border:0;border-radius:7px;background:#3157c8;color:#fff;font:inherit;font-weight:700;cursor:pointer";
			nextButton.addEventListener("click", () => {
				if (selected === null) return;
				if (selected === item.answer) score += 1;
				current += 1;
				if (current < questions.length) {
					selected = null;
					renderQuestion();
				} else {
					renderResult();
				}
			});

			footer.append(status, nextButton);
			app.append(title, progress, progressBar, form, options, footer);
		}

		function renderResult() {
			app.replaceChildren();
			const title = document.createElement("h1");
			title.id = "quiz-title";
			title.textContent = "Quiz complete!";
			title.style.cssText = "margin-top:0;font-size:1.6rem";
			const result = document.createElement("p");
			result.setAttribute("role", "status");
			result.style.fontSize = "1.15rem";
			result.textContent = `Your score: ${score} out of ${questions.length} (${Math.round(score / questions.length * 100)}%).`;
			const message = document.createElement("p");
			message.textContent = score === questions.length
				? "10/10? You clearly Cheated...kidding, Nice Work"
				: score >= 7
					? "Oh hey you got a passing score... you can do better."
					: "Did you Study? Why not actually look over the material this time.";
			const restart = document.createElement("button");
			restart.type = "button";
			restart.textContent = "Try again";
			restart.style.cssText = "padding:.65rem 1rem;border:0;border-radius:7px;background:#3157c8;color:#fff;font:inherit;font-weight:700;cursor:pointer";
			restart.addEventListener("click", () => {
				current = 0;
				score = 0;
				selected = null;
				renderQuestion();
			});
			app.append(title, result, message, restart);
			restart.focus();
		}

		renderQuestion();
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", startQuiz, { once: true });
	} else {
		startQuiz();
	}
})();
