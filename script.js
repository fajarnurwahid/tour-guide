tourGuide({
    steps: [
        {
            title: "Step 1",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum et lacus mollis.",
            element: document.querySelector(".card-image"),
        },
        {
            title: "Step 2",
            element: document.querySelector(".card-title"),
        },
        {
            title: "Step 3",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum et lacus mollis.",
            element: document.querySelector(".card-category"),
        },
        {
            title: "Step 4",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum et lacus mollis.",
            element: document.querySelector(".card-read-more"),
        },
    ],
});

/**
 *
 * @param {Object} config
 * @param {Array<{title: string, description?: string, element: HTMLElement}>} config.steps
 * @param {number} [config.padding=8]
 */
function tourGuide(config) {
    let activeStep = 0;
    let cleanup;
    clearTourGuide();
    const tourGuide = createTourGuide();
    const tourGuideLayer = createTourGuideLayer();
    const tourGuideOverlay = createTourGuideOverlay();
    tourGuide.appendChild(tourGuideLayer);
    tourGuide.appendChild(tourGuideOverlay);
    document.body.appendChild(tourGuide);
    renderTourGuide();
    window.addEventListener("resize", renderTourGuide);

    function renderTourGuide() {
        document.querySelectorAll(".tour-guide-highlight").forEach(function (item) {
            item.classList.remove("tour-guide-highlight");
        });
        const step = config.steps[activeStep];
        if (!step) {
            return;
        }
        const padding = config.padding || 8;
        const rect = step.element.getBoundingClientRect();
        tourGuideLayer.style.top = `${rect.top + window.scrollY - padding}px`;
        tourGuideLayer.style.left = `${rect.left + window.scrollX - padding}px`;
        tourGuideLayer.style.width = `${rect.width + padding * 2}px`;
        tourGuideLayer.style.height = `${rect.height + padding * 2}px`;
        step.element.classList.add("tour-guide-highlight");
        step.element.scrollIntoView({ behavior: "smooth", block: "center" });
        const tourGuideTooltip = createTourGuideTooltip();
        tourGuideLayer.replaceChildren(tourGuideTooltip);
    }
    function createTourGuide() {
        const tourGuide = document.createElement("div");
        tourGuide.className = "tour-guide";
        tourGuide.setAttribute("data-tour-guide", "");
        return tourGuide;
    }
    function createTourGuideLayer() {
        const layer = document.createElement("div");
        layer.className = "tour-guide-layer";
        return layer;
    }
    function createTourGuideOverlay() {
        const overlay = document.createElement("div");
        overlay.className = "tour-guide-overlay";
        return overlay;
    }
    function createTourGuideTooltip() {
        const step = config.steps[activeStep];
        if (!step) {
            return;
        }
        const tooltip = document.createElement("div");
        tooltip.className = "tour-guide-tooltip";
        const close = document.createElement("button");
        close.type = "button";
        close.className = "tour-guide-close";
        close.innerHTML = "&times;";
        close.addEventListener("click", clearTourGuide);
        tooltip.appendChild(close);
        const title = document.createElement("p");
        title.className = "tour-guide-title";
        title.textContent = step.title;
        tooltip.appendChild(title);
        if (step.description) {
            const description = document.createElement("p");
            description.className = "tour-guide-description";
            description.textContent = step.description;
            tooltip.appendChild(description);
        }
        const bottom = document.createElement("div");
        bottom.className = "tour-guide-bottom";
        tooltip.appendChild(bottom);
        const tourGuideStep = document.createElement("span");
        tourGuideStep.className = "tour-guide-step";
        tourGuideStep.textContent = `${activeStep + 1}/${config.steps.length}`;
        bottom.appendChild(tourGuideStep);
        const tourGuideAction = document.createElement("div");
        tourGuideAction.className = "tour-guide-action";
        bottom.appendChild(tourGuideAction);
        if (activeStep > 0) {
            const back = document.createElement("button");
            back.type = "button";
            back.className = "btn btn-light btn-sm";
            back.textContent = "Back";
            back.addEventListener("click", function () {
                activeStep--;
                renderTourGuide();
            });
            tourGuideAction.appendChild(back);
        }
        const next = document.createElement("button");
        next.type = "button";
        next.className = "btn btn-primary btn-sm";
        next.textContent = activeStep === config.steps.length - 1 ? "Finish" : "Next";
        next.addEventListener("click", function () {
            if (activeStep === config.steps.length - 1) {
                clearTourGuide();
                return;
            }
            activeStep++;
            renderTourGuide();
        });
        tourGuideAction.appendChild(next);
        cleanup = window.FloatingUIDOM.autoUpdate(tourGuideLayer, tooltip, function () {
            updateTooltipPosition(tourGuideLayer, tooltip);
        });
        return tooltip;
    }
    function updateTooltipPosition(ref, tooltip) {
        window.FloatingUIDOM.computePosition(ref, tooltip, {
            strategy: "fixed",
            middleware: [window.FloatingUICore.offset(8), window.FloatingUICore.flip(), window.FloatingUICore.shift()],
        }).then(function ({ x, y }) {
            Object.assign(tooltip.style, {
                left: `${x}px`,
                top: `${y}px`,
            });
        });
    }
    function clearTourGuide() {
        document.querySelectorAll("[data-tour-guide]").forEach(function (item) {
            item.remove();
        });
        if (cleanup) {
            cleanup();
            cleanup = null;
        }
    }
}
