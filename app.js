const prompts = [
    "What is one way you have grown as a person recently?",
    "What is one event in the future you are looking forward to, and why?",
    "Write a short letter to your future self. What would you want that person to remember?",
    "What are three things at home that help you take care of yourself?",
    "What helps you feel healthy and well?",
    "What is something that you feel grateful to have experienced?",
    "What is one specific habit that improves your physical health?",
    "Name five things your past self would be proud of in your life today.",
    "Describe a recent moment when your natural strengths showed clearly, when your talents really got to click into place.",
    "What is a meaningful gift you received recently?",
    "Recall a specific moment you felt perfectly understood by someone. What happened?",
    "Write down three of the happiest moments you can think of.",
    "Who is someone that makes your life better? How do they do that?",
    "What is one thing someone does for you that you feel grateful for?",
    "Think of someone you love. What do you appreciate most about them today?",
    "How do you usually show appreciation to others?",
    "What is a small way you and a friend show you care about each other?",
    "Name three people who can always put a smile on your face.",
    "Describe a favorite memory with someone important to you.",
    "Recall a recent gesture that made you feel loved.",
    "How has a friend supported or inspired you lately?",
    "What is a recent compliment you received that made you feel good?",
    "Choose a recent photo that makes you smile. Describe it. What is happening in it?",
    "When you feel safe and relaxed, what does that actually feel like in your body? Examples: a deep breath, relaxed shoulders, or a sense of warmth.",
    "How has a family member or close friend supported you in an important way?",
    "What is one positive experience that changed your life in a meaningful way?",
    "Describe a recent conversation that left you feeling good.",
    "How does movement or exercise affect your mood?",
    "What are you learning about yourself right now?",
    "Who is someone you cannot imagine life without?",
    "If you could send one sentence into the future, what would it say?",
    "What is something you tried for the first time recently?",
    "What positive feelings did you notice today?",
    "Who is someone you have never met, but who has helped you in some way?",
    "What is something beautiful you saw today?",
    "When did you last feel awe or wonder?",
    "What is something valuable you learned today?",
    "Describe your perfect rainy day using your senses. What do you hear, smell, and see?",
    "How has practicing gratitude been changing your thoughts lately?",
    "Write a short thank-you note to someone you are thinking of.",
    "What is something you recently finished that you feel proud of?",
    "What is a sound, smell, or sight that makes you feel at home?",
    "What is something that can always make you happy, even on hard days?",
    "When was the last time someone thanked you? What was it for?",
    "What are you struggling with right now? Write yourself one encouraging, kind sentence as if to a friend.",
    "What is something you appreciate about the time you live in now?",
    "Acknowledge your inner strength by remembering a time it carried you through something hard.",
    "Recall a recent moment when someone was kind to you.",
    "Look around you. What is one small object you are grateful for?",
    "Describe a recent moment when you felt completely at peace.",
    "Recall a time you felt grateful for something a loved one did.",
    "Name one positive thing from today, even if it was small.",
    "Write a short thank-you note to yourself for something you have handled well.",
    "What is one small thing you look forward to or hope for this week?",
    "Imagine your life one year from now. What is the most important change?",
    "List five tools or items that make daily life easier.",
    "What are three good things you have today that you did not have five years ago?",
    "What is something you use every day that you often take for granted? Examples: a favorite mug or a warm shower.",
    "What is an achievement you are genuinely proud of?",
    "What do you need more of right now? What is one small step toward that?",
    "What is one lesson, either recent or old, that you are thankful to have learned?",
    "What would you hope your future self understands about this period of your life?",
    "What is a skill you have that might surprise people?",
    "Describe yourself using five positive words.",
    "When did you last feel you did not have to pretend or keep up a facade? Why was it different than other times?",
    "What would a perfect day look like for you?",
    "What is your favorite part of everyday life?",
    "What is one of the qualities in your personality that you appreciate?",
    "How do you hope people close to you experience you?",
    "What activity brings you the most joy? Why?",
    "What is one thing you appreciate about your body?",
    "Recall a time you stood up for someone or took a stand for something that mattered to you.",
    "What does true happiness mean to you?",
    "Describe to a stranger who you are in 15 to 20 words.",
    "Which part of your day do you look forward to the most?",
    "List three small things that help you relax or breathe easier.",
    "What place would you love to visit again? Why is that?",
    "Forgive yourself for one thing. What changes when you do?",
    "Describe a favorite childhood memory. What detail stands out most?",
    "What life lesson shaped who you are today?",
    "What song always lifts your mood?",
    "What part of your health are you grateful for today?",
    "What is one important thing you have learned about yourself this year?",
    "If you could set the tone for the coming week, what would be one intention you would set?",
    "Remember a time you did better than you expected.",
    "Who would you call in an emergency? Why?",
    "Describe a small act of kindness you did recently.",
    "What is a boundary you recently set to protect your peace?",
    "What is one of the most important pieces of advice you have received?",
    "What would you tell your 15-year-old self today?"
];

const galleryEntries = [
    {
        prompt: "What is a lesson you are thankful you learned?",
        answer: "That no is a complete sentence. Protecting my own space, energy, and peace is part of how I stay kind to myself and to other people."
    },
    {
        prompt: "What would you tell your 15-year-old self today?",
        answer: "It will get so much better. You will find people who love the parts of you that once felt strange."
    },
    {
        prompt: "Who is someone that makes your life better?",
        answer: "The person who checks in on me with the kind of phone call where nothing has to be solved. We just talk, and somehow I feel steadier after."
    },
    {
        prompt: "What is something beautiful you saw today?",
        answer: "The rain. The sound of it, the smell of it, the way it softens everything around me. It made the whole day feel gentler."
    },
    {
        prompt: "What is a lesson you are thankful you learned?",
        answer: "Even the hard lessons mattered. I would not have chosen them, but they shaped the parts of me that know how to keep going."
    },
    {
        prompt: "Who is someone that makes your life better?",
        answer: "My neighbor. She waves, remembers small details, and checks in on my cat when I am away. It makes the world feel warmer."
    },
    {
        prompt: "What would you tell your 15-year-old self today?",
        answer: "Things will change. The time in between matters too, because it is where you become the person you are still growing into."
    }
];

const localKeys = ["theme", "promptsViewed", "cookieConsent", "adminToken"];
const sessionValues = new Map();
const storage = {
    get(key, fallback) {
        if (sessionValues.has(key)) return sessionValues.get(key) ?? fallback;
        try { return window.localStorage.getItem(key) ?? fallback; }
        catch { return fallback; }
    },
    set(key, value) {
        try {
            window.localStorage.setItem(key, value);
            sessionValues.delete(key);
            return true;
        } catch {
            sessionValues.set(key, value);
            return false;
        }
    },
    remove(key) {
        try {
            window.localStorage.removeItem(key);
            sessionValues.delete(key);
            return true;
        } catch {
            sessionValues.set(key, null);
            return false;
        }
    }
};
let currentPromptText = "";
let lastPromptIndex = -1;
let activeOverlay = null;
let previousFocus = null;
let historyClosePending = false;
let promptsViewed = readPromptCount();
let promptFade;
let analyticsRequests = null;
let analyticsPageCounted = false;

const dom = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
    initCrashHandler();

    dom.siteShell = document.querySelector(".site-shell");
    dom.promptDisplay = document.getElementById("prompt-display");
    dom.reflectButton = document.getElementById("reflect-button");
    dom.newPromptButton = document.getElementById("new-prompt-button");
    dom.lockedPrompt = document.getElementById("locked-prompt");
    dom.hiddenPromptInput = document.getElementById("hidden-prompt-input");
    dom.promptCount = document.getElementById("prompt-count");
    dom.shareStatus = document.getElementById("share-status");
    dom.year = document.getElementById("year");
    dom.reflectionText = document.getElementById("reflection-text");
    dom.reflectionCount = document.getElementById("reflection-count");
    dom.startNewReflection = document.getElementById("start-new-reflection");
    dom.galleryList = document.getElementById("gallery-list");
    dom.themeToggle = document.querySelector("[data-theme-toggle]");
    dom.themeIcon = document.getElementById("theme-icon");
    dom.notesCount = document.getElementById("notes-count");
    dom.cookieBanner = document.getElementById("cookie-banner");
    dom.cookieAcceptBtn = document.getElementById("cookie-accept-btn");
    dom.cookieDeclineBtn = document.getElementById("cookie-decline-btn");
    dom.cookieSettingsTrigger = document.getElementById("cookie-settings-trigger");

    bindEvents();
    renderGallery();
    initTheme();
    updatePromptCount();
    updateReflectionCount();
    if (storage.get("cookieConsent", "false") === "true" && !storage.set("cookieConsent", "true")) {
        sessionValues.set("cookieConsent", "false");
        document.getElementById("analytics-status").textContent = "Analytics is off because your browser couldn’t save the setting.";
    }
    syncAnalyticsState();
    checkCookieConsent();
    setupSubmissions();
    storage.remove("adminToken");
    dom.year.textContent = String(new Date().getFullYear());
    getRandomPrompt();
    restoreOverlayState();
}

function bindEvents() {
    dom.newPromptButton.addEventListener("click", getRandomPrompt);
    dom.themeToggle.addEventListener("click", toggleTheme);
    dom.reflectionText.addEventListener("input", updateReflectionCount);
    dom.startNewReflection.addEventListener("click", () => {
        if (!window.confirm("Discard this unfinished reflection?")) return;
        dom.reflectionText.value = "";
        document.getElementById("reflection-status").textContent = "";
        syncPromptState();
        updateReflectionCount();
        dom.reflectionText.focus();
    });

    document.querySelectorAll("[data-overlay-trigger]").forEach((button) => {
        button.addEventListener("click", () => openOverlay(button.dataset.overlayTrigger));
    });

    document.querySelectorAll("[data-close-overlay]").forEach((button) => {
        button.addEventListener("click", closeAllOverlays);
    });

    document.querySelectorAll(".overlay").forEach((overlay) => {
        overlay.addEventListener("click", (event) => {
            if (event.target === overlay) {
                closeAllOverlays();
            }
        });
    });

    document.querySelectorAll("[data-share]").forEach((button) => {
        button.addEventListener("click", () => socialShare(button.dataset.share));
    });

    const checkbox = document.getElementById("cookie-consent-checkbox");
    checkbox.addEventListener("change", () => setAnalyticsConsent(checkbox.checked));
    for (const [button, consent] of [[dom.cookieAcceptBtn, true], [dom.cookieDeclineBtn, false]]) {
        button.addEventListener("click", () => {
            setAnalyticsConsent(consent);
            dom.reflectButton.focus({ preventScroll: true });
        });
    }
    window.addEventListener("storage", (event) => {
        if (event.key === "theme" || event.key === null) initTheme();
        if (event.key === "promptsViewed" || event.key === null) {
            promptsViewed = readPromptCount();
            updatePromptCount();
        }
        if (event.key === "cookieConsent" || event.key === null) {
            syncAnalyticsState();
            checkCookieConsent();
        }
    });

    if (dom.cookieSettingsTrigger) {
        dom.cookieSettingsTrigger.addEventListener("click", () => {
            openOverlay("settingsOverlay", { opener: dom.cookieSettingsTrigger });
        });
    }

    const exportBtn = document.getElementById("export-data-btn");
    if (exportBtn) {
        exportBtn.addEventListener("click", exportUserData);
    }

    const deleteBtn = document.getElementById("delete-data-btn");
    if (deleteBtn) {
        deleteBtn.addEventListener("click", deleteUserData);
    }


    document.addEventListener("keydown", handleGlobalKeydown);
}

function handleGlobalKeydown(event) {
    if (event.key === "Escape" && activeOverlay) {
        closeAllOverlays();
        return;
    }

    if (event.key === "Tab" && activeOverlay) {
        trapFocus(event);
    }
}

function trapFocus(event) {
    if (!activeOverlay) {
        return;
    }

    const focusable = getFocusableElements(activeOverlay);
    if (focusable.length === 0) {
        return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!activeOverlay.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
}

function getFocusableElements(container) {
    return Array.from(
        container.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
        )
    ).filter((element) => {
        if (element.hasAttribute("hidden")) {
            return false;
        }

        if (element.classList.contains("honeypot")) {
            return false;
        }

        if (element.getAttribute("aria-hidden") === "true") {
            return false;
        }

        return element.tabIndex >= 0 && element.getClientRects().length > 0 && getComputedStyle(element).visibility !== "hidden";
    });
}

function choosePromptIndex() {
    if (prompts.length === 1) return 0;
    if (lastPromptIndex < 0) return Math.floor(Math.random() * prompts.length);
    const index = Math.floor(Math.random() * (prompts.length - 1));
    return index < lastPromptIndex ? index : index + 1;
}

function getRandomPrompt() {
    lastPromptIndex = choosePromptIndex();
    currentPromptText = prompts[lastPromptIndex];
    dom.promptDisplay.textContent = currentPromptText;
    dom.reflectButton.disabled = false;
    promptFade?.cancel();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        promptFade = dom.promptDisplay.animate([{ opacity: 0.65 }, { opacity: 1 }], 180);
    }
    incrementPromptCount();
    updateReflectionCount();
}

function syncPromptState() {
    dom.lockedPrompt.textContent = currentPromptText;
    dom.hiddenPromptInput.value = currentPromptText;
}

function setBackgroundInert(inert) {
    document.querySelectorAll("body > .skip-link, body > .top-nav, body > .site-shell, body > .site-footer, body > #cookie-banner")
        .forEach(element => { element.inert = inert; });
}

function openOverlay(id, options = {}) {
    const { pushState = true, opener = document.activeElement } = options;
    const overlay = document.getElementById(id);
    if (historyClosePending || !overlay?.classList.contains("overlay") || activeOverlay === overlay) return;
    if (id === "reflectOverlay" && !currentPromptText) return;

    const switching = Boolean(activeOverlay);
    if (switching) activeOverlay.hidden = true;
    else previousFocus = opener instanceof HTMLElement ? opener : null;
    if (id === "reflectOverlay") {
        if (!dom.reflectionText.value.trim()) syncPromptState();
        updateReflectionCount();
    }

    activeOverlay = overlay;
    overlay.hidden = false;
    placeCrashBanner();
    document.body.classList.add("overlay-open");
    dom.siteShell.classList.add("blurred");
    setBackgroundInert(true);

    if (pushState) {
        if (switching) history.replaceState({ overlay: id }, "");
        else history.pushState({ overlay: id }, "");
    }
    getFocusableElements(overlay)[0]?.focus();
}

function closeAllOverlays(options = {}) {
    const { updateHistory = true } = options;
    if (!activeOverlay) return;
    const id = activeOverlay.id;
    if (updateHistory && history.state?.overlay === id && history.length > 1) {
        if (!historyClosePending) {
            historyClosePending = true;
            history.back();
        }
        return;
    }
    if (updateHistory && history.state?.overlay === id) history.replaceState(null, "");
    activeOverlay.hidden = true;
    activeOverlay = null;
    placeCrashBanner();
    document.body.classList.remove("overlay-open");
    dom.siteShell.classList.remove("blurred");
    setBackgroundInert(false);
    if (storage.get("cookieConsent", null) === null) checkCookieConsent();
    const fallback = document.querySelector('[data-overlay-trigger="' + id + '"]');
    const target = previousFocus?.isConnected && previousFocus.getClientRects().length > 0 && previousFocus !== document.body
        ? previousFocus : fallback;
    previousFocus = null;
    target?.focus();
}

window.addEventListener("popstate", (event) => {
    historyClosePending = false;
    if (event.state?.overlay) openOverlay(event.state.overlay, { pushState: false });
    else closeAllOverlays({ updateHistory: false });
});

function restoreOverlayState() {
    if (history.state?.overlay) openOverlay(history.state.overlay, { pushState: false });
}

function renderGallery() {
    dom.galleryList.textContent = "";

    if (dom.notesCount) {
        dom.notesCount.textContent = String(galleryEntries.length);
    }

    galleryEntries.forEach((entry) => {
        const entryDiv = document.createElement("article");
        entryDiv.className = "gallery-entry";

        const promptLine = document.createElement("span");
        promptLine.className = "gallery-reflecting-on";
        promptLine.textContent = `Reflecting on ${entry.prompt}`;

        const answer = document.createElement("p");
        answer.className = "gallery-answer";
        answer.textContent = `"${entry.answer}"`;

        entryDiv.append(promptLine, answer);
        dom.galleryList.appendChild(entryDiv);
    });
}

function socialShare(platform) {
    const pageUrl = window.location.origin + window.location.pathname;
    const encodedUrl = encodeURIComponent(pageUrl);
    const encodedText = encodeURIComponent(
        `I found this digital space for gratitude. Here’s a prompt: "${currentPromptText}"`
    );

    const shareUrls = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        x: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
        whatsapp: `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`,
        linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}`,
        threads: `https://www.threads.net/intent/post?text=${encodedText}%20${encodedUrl}`,
        reddit: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedText}`
    };

    if (platform === "copy") {
        copyLink(pageUrl);
        return;
    }

    const targetUrl = shareUrls[platform];
    if (!targetUrl) {
        return;
    }

    window.open(targetUrl, "_blank", "noopener,noreferrer");
    updateShareStatus("If sharing did not open, use Copy Link instead.");
}

async function copyLink(pageUrl) {
    try {
        await navigator.clipboard.writeText(pageUrl);
        updateShareStatus("Link copied to clipboard.");
    } catch {
        updateShareStatus(`Copy failed. You can select and copy this link: ${pageUrl}`);
    }
}

function updateShareStatus(message) {
    dom.shareStatus.textContent = message;
}

function incrementPromptCount() {
    promptsViewed = readPromptCount();
    if (promptsViewed < Number.MAX_SAFE_INTEGER) promptsViewed += 1;
    storage.set("promptsViewed", String(promptsViewed));
    updatePromptCount();

    countAnalytics("/event/prompt-delivered", "Prompt Delivered", true);
}

function updatePromptCount() {
    dom.promptCount.textContent = promptsViewed.toLocaleString();
    document.getElementById("prompt-count-label").textContent = promptsViewed === 1 ? "prompt opened on this device" : "prompts opened on this device";
}

function readPromptCount() {
    const count = Number(storage.get("promptsViewed", "0"));
    return Number.isSafeInteger(count) && count >= 0 ? count : 0;
}

function updateReflectionCount() {
    const currentLength = dom.reflectionText.value.length;
    dom.reflectionCount.textContent = `${currentLength} / 2000`;
    const hasDraft = Boolean(dom.reflectionText.value.trim());
    const earlierDraft = hasDraft && dom.hiddenPromptInput.value !== currentPromptText;
    dom.reflectButton.textContent = earlierDraft ? "Resume reflection" : "Reflect on this";
    dom.startNewReflection.hidden = !hasDraft;
    dom.startNewReflection.textContent = earlierDraft ? "Start a new reflection" : "Discard draft";
    updateLeaveWarning();
}

function warnBeforeLeaving(event) {
    event.preventDefault();
    event.returnValue = true;
}

function updateLeaveWarning() {
    const feedback = document.getElementById("feedback-form");
    const hasDraft = dom.reflectionText.value.trim() ||
        [...feedback.querySelectorAll("textarea, select")].some(field => field.value.trim());
    if (hasDraft) window.addEventListener("beforeunload", warnBeforeLeaving);
    else window.removeEventListener("beforeunload", warnBeforeLeaving);
}

function initTheme() {
    const savedTheme = storage.get("theme", "");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = savedTheme || (prefersDark ? "dark" : "light");

    applyTheme(theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);
    storage.set("theme", nextTheme);
}

function applyTheme(theme) {
    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        dom.themeIcon.textContent = "Light";
        dom.themeToggle.setAttribute("aria-label", "Switch to light theme");
    } else {
        document.documentElement.removeAttribute("data-theme");
        dom.themeIcon.textContent = "Dark";
        dom.themeToggle.setAttribute("aria-label", "Switch to dark theme");
    }
}

function setAnalyticsConsent(enabled) {
    const saved = storage.set("cookieConsent", String(enabled));
    if (!saved && !enabled) {
        // Removal can still work when writes are blocked or storage is full.
        storage.remove("cookieConsent");
        sessionValues.set("cookieConsent", "false");
    }
    document.getElementById("analytics-status").textContent = saved ? "" :
        "Your choice applies on this page. Your browser couldn’t save the setting.";
    syncAnalyticsState();
    checkCookieConsent();
}

function syncAnalyticsState() {
    const consent = storage.get("cookieConsent", "false") === "true";
    document.getElementById("cookie-consent-checkbox").checked = consent;
    if (!consent) {
        analyticsRequests?.abort();
        analyticsRequests = null;
        return;
    }
    analyticsRequests ??= new AbortController();
    if (!analyticsPageCounted) {
        analyticsPageCounted = true;
        countAnalytics("/", "The Gratitude Journal", false);
    }
}

function countAnalytics(path, title, event) {
    if (!analyticsRequests || storage.get("cookieConsent", "false") !== "true") return;
    const url = new URL("https://ruishinor.goatcounter.com/count");
    url.search = new URLSearchParams({ p: path, t: title, e: String(event) });
    void fetch(url, {
        mode: "no-cors",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        cache: "no-store",
        signal: analyticsRequests.signal
    }).catch(() => { /* Statistics should never interrupt a visit. */ });
}

function checkCookieConsent() {
    dom.cookieBanner.hidden = storage.get("cookieConsent", null) !== null;
}

function exportUserData() {
    const data = {
        exportedAt: new Date().toISOString(),
        application: "The Gratitude Journal",
        theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
        promptsViewed,
        cookieConsent: storage.get("cookieConsent", "false") === "true"
    };

    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.href = url;
    a.download = "gratitude-journal-data.json";
    document.body.appendChild(a);
    a.click();
    
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function deleteUserData() {
    if (!window.confirm("Clear this site's saved settings and prompt count?")) return;
    const cleared = resetLocalSettings();
    document.getElementById("local-data-status").textContent = cleared
        ? "Saved settings and prompt count cleared."
        : "Settings were reset on this page. Some settings may still be saved in your browser.";
}

function resetLocalSettings() {
    const failed = localKeys.filter(key => !storage.remove(key));
    if (failed.includes("cookieConsent")) storage.set("cookieConsent", "false");
    promptsViewed = 0;
    updatePromptCount();
    initTheme();
    syncAnalyticsState();
    checkCookieConsent();
    document.getElementById("analytics-status").textContent = "";
    return failed.length === 0;
}

function initCrashHandler() {
    window.addEventListener("error", showCrashUI);
    window.addEventListener("unhandledrejection", showCrashUI);
}

function showCrashUI() {
    if (document.getElementById("crash-banner")) {
        return;
    }

    const banner = document.createElement("div");
    banner.id = "crash-banner";
    banner.setAttribute("role", "alert");
    banner.className = "crash-banner";
    
    const title = document.createElement("strong");
    title.textContent = "Something went wrong.";
    
    const details = document.createElement("p");
    details.textContent = "Copy any unfinished writing before reloading.";
    
    const buttonGroup = document.createElement("div");
    buttonGroup.className = "crash-buttons";
    
    const reloadBtn = document.createElement("button");
    reloadBtn.type = "button";
    reloadBtn.className = "btn btn-subtle";
    reloadBtn.textContent = "Reload Page";
    reloadBtn.addEventListener("click", () => window.location.reload());
    
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn btn-subtle btn-reset-local";
    resetBtn.textContent = "Reset saved preferences";
    resetBtn.addEventListener("click", () => {
        if (window.confirm("This will clear your local settings and reload. Proceed?")) {
            const cleared = resetLocalSettings();
            details.textContent = cleared ? "Saved settings were cleared. Copy any unfinished writing before reloading."
                : "Some settings may still be saved in your browser. Copy any unfinished writing before reloading.";
        }
    });

    buttonGroup.append(reloadBtn, resetBtn);
    banner.append(title, details, buttonGroup);
    placeCrashBanner(banner);
}

function placeCrashBanner(banner = document.getElementById("crash-banner")) {
    if (banner) (activeOverlay?.querySelector(".overlay-content") ?? document.body).prepend(banner);
}

function setupSubmissions() {
    for (const kind of ["reflection", "feedback"]) {
        const form = document.getElementById(`${kind}-form`);
        const status = document.getElementById(`${kind}-status`);
        const text = form.querySelector("textarea");
        const submit = form.querySelector('[type="submit"]');
        const selects = [...form.querySelectorAll("select")];
        const isReflection = kind === "reflection";
        let sending = false;

        form.addEventListener("input", () => {
            if (!sending) status.textContent = "";
            if (!isReflection) updateLeaveWarning();
        });
        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            if (sending) return;

            const value = text.value.trim();
            if (value.length === 0 && selects.every(select => select.value === "")) {
                status.textContent = isReflection ? "Write a reflection before sending." : "Choose an answer or write a comment before sending.";
                (selects[0] ?? text).focus();
                return;
            }
            if (text.value.length > text.maxLength) {
                status.textContent = `Please keep your message to ${text.maxLength} characters or fewer.`;
                text.focus();
                return;
            }
            if (isReflection && !dom.hiddenPromptInput.value) {
                status.textContent = "Close and reopen the reflection to select a prompt.";
                return;
            }
            const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
            const phonePattern = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
            if ((emailPattern.test(value) || phonePattern.test(value)) &&
                !window.confirm("This may contain an email address or phone number. Send it anyway?")) {
                text.focus();
                return;
            }

            const body = new FormData(form);
            sending = true;
            submit.setAttribute("aria-disabled", "true");
            text.readOnly = true;
            for (const select of selects) select.disabled = true;
            if (isReflection) dom.startNewReflection.disabled = true;
            status.textContent = "Sending…";

            try {
                const response = await fetch(form.action, {
                    method: "POST",
                    headers: { Accept: "application/json" },
                    body,
                    credentials: "omit",
                    referrerPolicy: "no-referrer",
                    redirect: "error",
                    signal: AbortSignal.timeout(15000)
                });
                const result = response.ok ? await response.json() : null;
                const acknowledged = result?.ok === true || typeof result?.next === "string";
                if (!acknowledged || result.error || result.errors) {
                    throw new Error("Submission was not acknowledged");
                }
                form.reset();
                if (isReflection) {
                    syncPromptState();
                    updateReflectionCount();
                } else updateLeaveWarning();
                status.textContent = isReflection ? "Your reflection was sent for review." : "Your feedback was sent. Thank you.";
            } catch {
                const retained = isReflection ? "Your writing is still here." : "Your answers are still here.";
                status.textContent = `We couldn’t confirm it was sent. ${retained} If you try again, it may be sent twice.`;
            } finally {
                sending = false;
                submit.removeAttribute("aria-disabled");
                text.readOnly = false;
                for (const select of selects) select.disabled = false;
                if (isReflection) dom.startNewReflection.disabled = false;
            }
        });
    }
}
