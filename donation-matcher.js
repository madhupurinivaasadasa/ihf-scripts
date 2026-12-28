function getDonationForms() { return window.donationForms || {}; }

var vpfEmployerList = ["Adobe", "AMD", "Ameriprise", "Apple", "Applied Materials", "Broadcom", "ByteDance", "Cadence", "Ciena", "Cisco", "Clorox", "Cloudera", "Coupa Software", "Dell", "DIRECTV", "DocuSign", "Dolby", "eBay", "Equinix", "GE", "Genentech", "Genworth", "Gilead", "Google", "HPE", "Hewlett Packard Enterprise", "HPI", "Humana", "IBM", "Intel", "Intuit", "Intuitive Foundation", "Intuitive Surgical", "Juniper", "KLA", "Lam Research", "LexisNexis Risk", "LinkedIn", "Marvell Technology", "Marvell", "Microsoft", "Morgan Stanley", "NetApp", "Netflix", "Nutanix", "NVIDIA", "Okta", "Oracle", "Palo Alto Networks", "PayPal", "Pfizer", "PlayStation Cares", "Pure Good", "Pure Storage", "Roblox", "Salesforce", "Samsung", "SAP", "ServiceNow", "Solidigm", "Synopsys", "T-Mobile", "Veeva", "Veritas", "Visa", "Wells Fargo", "Yahoo", "Zoom"];

var matchingSupportedList = ["Adobe", "Apple", "AT&T", "Autodesk", "Backblaze", "BlackRock", "Blue Shield of California", "Ciena", "Cisco", "Delta Dental", "DocuSign", "Dropbox", "eBay", "Elasticsearch", "Electronic Arts", "Empower", "Equinix", "F5", "FalconX", "Gilead", "Google", "HPE", "Hewlett Packard Enterprise", "Indeed", "Intuit", "Kaiser Permanente", "Kaiser", "Keysight", "KLA", "Lumen", "McKesson", "Medtronic", "Netflix", "NVIDIA", "Okta", "Pega", "Salesforce", "SAP", "ServiceNow", "SPARK", "SurveyMonkey", "Synopsys", "T-Mobile", "TE Connectivity", "The Illumina Foundation", "Visa", "Walmart", "Wells Fargo", "Workday", "Zuora"];

var currentUrlType = "ihf";

function setEmployerCookie(name) {
    var encodedName = encodeURIComponent(name);
    var maxAge = 'max-age=31536000';
    var path = 'path=/';
    document.cookie = "ihf_employer_name=" + encodedName + "; " + path + "; domain=.kbmandir.org; " + maxAge;
    document.cookie = "ihf_employer_name=" + encodedName + "; " + path + "; domain=.kbgoshala.org; " + maxAge;
    document.cookie = "ihf_employer_name=" + encodedName + "; " + path + "; " + maxAge;
}

function getEmployerCookie() {
    var match = document.cookie.match(/(?:^|; )ihf_employer_name=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : null;
}

function getStoredEmployer() {
    return getEmployerCookie() || localStorage.getItem("ihf_employer_name") || "";
}

function employerNorm(name) {
    return String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function employerTokens(name) {
    var s = employerNorm(name).replace(/([a-z0-9])&([a-z0-9])/g, "$1$2");
    var parts = s.match(/[a-z0-9]+/g);
    return parts ? parts : [];
}

function employerEntryMatches(company, entry) {
    if (!String(company || "").trim() || !String(entry || "").trim()) return false;
    if (employerNorm(company) === employerNorm(entry)) return true;
    var entryTokens = employerTokens(entry);
    if (!entryTokens.length) return false;
    var companyTokens = employerTokens(company);
    for (var i = 0; i < entryTokens.length; i++) {
        if (companyTokens.indexOf(entryTokens[i]) === -1) return false;
    }
    return true;
}

function listMatchEmployers(name, list) {
    if (!employerNorm(name)) return false;
    var sorted = list.slice().sort(function (a, b) {
        return employerNorm(b).length - employerNorm(a).length;
    });
    return sorted.some(function (e) { return employerEntryMatches(name, e); });
}

function isVpfMatch(name) {
    return listMatchEmployers(name, vpfEmployerList);
}

function isMatchingSupported(name) {
    return listMatchEmployers(name, matchingSupportedList);
}

function isVpfOnlyEmployer(name) {
    return isVpfMatch(name) && !isMatchingSupported(name);
}

function getMatchTier(name) {
    if (!name || !name.trim()) return "none";
    // VPF list is for VPF-only employers; overlap + IHF list → default matching (IHF) tier.
    if (isVpfOnlyEmployer(name)) return "vpf";
    if (isMatchingSupported(name)) return "matching";
    return "none";
}

function getUrlTypeForEmployer(name) {
    return getMatchTier(name) === "vpf" ? "vpf" : "ihf";
}

function showBanner(name) {
    var banner = document.getElementById("employerBanner");
    var nameEl = document.getElementById("bannerEmployerName");
    var badge = document.getElementById("matchingBadge");
    nameEl.textContent = name;
    var tier = getMatchTier(name);
    if (tier === "vpf") {
        badge.textContent = "Matching eligible";
        badge.className = "matching-badge vpf";
    } else if (tier === "matching") {
        badge.textContent = "Employer supports matching";
        badge.className = "matching-badge matching-supported";
    } else {
        badge.textContent = "";
        badge.className = "matching-badge no-match";
    }
    banner.classList.add("visible");
}

function hideBanner() {
    document.getElementById("employerBanner").classList.remove("visible");
}

function persistEmployerLocally(name) {
    setEmployerCookie(name);
    localStorage.setItem("ihf_employer_name", name);
    currentUrlType = getUrlTypeForEmployer(name);
}

function syncEmployerToNeonAfterSave(name) {
    if (!window.kbmNeonDonor || typeof window.kbmNeonDonor.syncEmployerToNeonIfChanged !== "function") {
        return;
    }
    var bar = document.getElementById("kbmLoginBar");
    var redirect = bar
        ? (bar.getAttribute("data-redirect") || window.location.origin + window.location.pathname)
        : window.location.origin + window.location.pathname;
    var completeUrl = null;
    if (window.kbmNeonDonor.resolveAccountCompanyUrl) {
        var explicit = bar ? (bar.getAttribute("data-oauth-complete-url") || "").trim() : "";
        if (explicit) {
            completeUrl = explicit;
        } else {
            try {
                completeUrl = new URL("/api/neon/oauth/complete", redirect).href;
            } catch (e) {
                completeUrl = null;
            }
        }
    }
    window.kbmNeonDonor.syncEmployerToNeonIfChanged(name, completeUrl);
}

function saveEmployerLocallyAndMaybeSync(name) {
    persistEmployerLocally(name);
    syncEmployerToNeonAfterSave(name);
}

function showEmployerModal() {
    var banner = document.getElementById("employerBanner");
    var editRow = document.getElementById("bannerEditRow");
    if (editRow) { editRow.remove(); }

    editRow = document.createElement("div");
    editRow.id = "bannerEditRow";
    editRow.className = "banner-edit-row";
    editRow.innerHTML =
        '<input type="text" placeholder="Employer name" value="' + (getStoredEmployer() || '') + '" />' +
        '<button type="button">Apply</button>';

    var input = editRow.querySelector("input");
    var btn = editRow.querySelector("button");

    btn.addEventListener("click", function() {
        var name = input.value.trim();
        if (!name) { input.focus(); return; }
        saveEmployerLocallyAndMaybeSync(name);
        showBanner(name);
        editRow.remove();
        renderTiles(currentUrlType);
    });
    input.addEventListener("keydown", function(e) {
        if (e.key === "Enter") { btn.click(); }
    });

    banner.appendChild(editRow);
    attachAutocomplete(input);
    setTimeout(function() { input.focus(); }, 100);
}

var activeInlineInput = null;
var navigating = false;

// Resets navigating lock AND restores visual state on all tiles.
// Called by: visibilitychange (tab switch back), pageshow (bfcache), 3s safety timeout.
// Fixes: right-click/Cmd+click "Open in New Tab" left navigating=true permanently,
// making all tiles unclickable until page refresh.
function resetNavigating() {
    navigating = false;
    var tiles = document.querySelectorAll(".tile");
    for (var i = 0; i < tiles.length; i++) {
        tiles[i].style.opacity = "";
        tiles[i].style.pointerEvents = "";
        var cta = tiles[i].querySelector(".tile-cta");
        if (cta && cta.textContent === "Loading...") cta.textContent = "Donate now";
    }
}

function showLoading(el) {
    if (navigating) return false;
    navigating = true;
    if (el) {
        el.style.opacity = "0.6";
        el.style.pointerEvents = "none";
    }
    var cta = el && el.querySelector(".tile-cta");
    if (cta) cta.textContent = "Loading...";
    // If the inline employer input is open, swap its UI to a loading state.
    // Without this, the .tile-cta text change is hidden behind the inline
    // overlay and the user sees nothing happen for 1-3s on slow networks.
    var inline = el && el.querySelector(".tile-inline-employer");
    if (inline) {
        inline.classList.add("is-loading");
        inline.innerHTML = '<div class="tile-inline-loading"><div class="tile-inline-spinner" aria-hidden="true"></div><p>Loading donation form…</p></div>';
    }
    // Safety net: if navigation doesn't happen within 3s (popup blocked, network error,
    // Cmd+click opened new tab), reset so tiles aren't stuck forever.
    setTimeout(function() {
        if (navigating) resetNavigating();
    }, 3000);
    return true;
}

// Tells parent frame to resize iframe after content height changes
// (e.g., inline employer input shown/dismissed). Wrapped in try/catch
// because window.top access throws SecurityError in cross-origin iframes.
function notifyIframeHeight() {
    try {
        if (window !== window.top) {
            window.parent.postMessage({ type: "donationPageHeight", height: document.body.scrollHeight }, "*");
        }
    } catch(e) {}
}

function showInlineEmployerInput(card, form, queryString) {
    if (activeInlineInput) activeInlineInput.remove();

    var wrapper = document.createElement("div");
    wrapper.className = "tile-inline-employer";
    wrapper.innerHTML =
        '<span class="tile-inline-close" role="button" aria-label="Close">&times;</span>' +
        '<p class="tile-inline-title">Double your donation!</p>' +
        '<p class="tile-inline-subtitle">Enter your employer name to check if your gift can be matched.</p>' +
        '<div class="tile-inline-input-row">' +
        '<input type="text" placeholder="Employer name" />' +
        '<button type="button">Apply</button>' +
        '<button type="button" class="tile-inline-skip-btn">Not applicable</button>' +
        '</div>';

    var input = wrapper.querySelector("input");
    var btn = wrapper.querySelector("button");
    var skip = wrapper.querySelector(".tile-inline-skip-btn");
    var closeBtn = wrapper.querySelector(".tile-inline-close");

    function stopAll(e) { e.preventDefault(); e.stopPropagation(); }

    // Close/dismiss the inline employer input (X button or Escape key)
    function dismissInline() {
        wrapper.remove();
        if (activeInlineInput === wrapper) activeInlineInput = null;
        notifyIframeHeight();
    }

    // Cross-origin safe navigation: window.top throws in cross-origin iframes
    function navigateTo(url) {
        try { (window.top || window).location.href = url; }
        catch (e) { window.location.href = url; }
    }

    function submitEmployer() {
        var name = input.value.trim();
        if (!name) { input.focus(); return; }
        if (!showLoading(card)) return;
        saveEmployerLocallyAndMaybeSync(name);
        navigateTo(form[currentUrlType] + queryString);
    }

    function skipEmployer() {
        if (!showLoading(card)) return;
        setEmployerCookie("NA");
        localStorage.setItem("ihf_employer_name", "NA");
        navigateTo(form["ihf"] + queryString);
    }

    closeBtn.addEventListener("click", function(e) { stopAll(e); dismissInline(); });
    btn.addEventListener("click", function(e) { stopAll(e); submitEmployer(); });
    skip.addEventListener("click", function(e) { stopAll(e); skipEmployer(); });
    input.addEventListener("keydown", function(e) { 
        e.stopPropagation();
        if (e.key === "Enter") { e.preventDefault(); submitEmployer(); }
        if (e.key === "Escape") { dismissInline(); }
    });
    input.addEventListener("click", stopAll);
    input.addEventListener("mousedown", stopAll);
    input.addEventListener("touchstart", function(e) { e.stopPropagation(); });
    input.addEventListener("touchend", function(e) { e.stopPropagation(); e.preventDefault(); input.focus(); });
    wrapper.addEventListener("click", stopAll);
    wrapper.addEventListener("mousedown", stopAll);
    wrapper.addEventListener("touchstart", function(e) { e.stopPropagation(); });

    var tileBody = card.querySelector(".tile-body");
    if (tileBody) {
        card.insertBefore(wrapper, tileBody);
    } else {
        card.appendChild(wrapper);
    }
    activeInlineInput = wrapper;
    attachAutocomplete(input);
    notifyIframeHeight();
    setTimeout(function() { 
        wrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function() { input.focus(); }, 300);
    }, 50);
}

// DO NOT TOUCH image attributes — tuned for Lighthouse LCP/CLS:
//   Hero:  width=720 height=405, loading="eager", decoding="sync", fetchPriority="high"
//   Grid:  width=340 height=180, loading="lazy",  decoding="async", opacity:0 until onload
// DO NOT add opacity:0 to hero image — breaks LCP detection.
// DO NOT remove width/height — they prevent CLS by reserving aspect-ratio space.
function buildCard(form, urlType, queryString, isHero) {
    var card = document.createElement("a");
    card.href = form[urlType] + queryString;
    card.target = "_top";
    card.className = "tile";
    card.addEventListener("click", function(e) {
        if (activeInlineInput && card.contains(activeInlineInput)) {
            e.preventDefault();
            return;
        }
        var employer = getStoredEmployer();
        if (employer && employer.trim()) {
            if (!showLoading(card)) { e.preventDefault(); return; }
            card.href = form[currentUrlType] + queryString;
            return;
        }
        e.preventDefault();
        showInlineEmployerInput(card, form, queryString);
    });

    var imageWrap = document.createElement("div");
    imageWrap.className = "tile-image-wrap";

    var placeholder = document.createElement("div");
    placeholder.className = "image-placeholder";
    placeholder.style.backgroundColor = form.bgColor || "#e0e0e0";
    placeholder.innerHTML = '<div class="placeholder-content"><div class="placeholder-icon">' +
        (form.icon || "🙏") + '</div><div class="placeholder-text">' + form.label + '</div></div>';

    var img = document.createElement("img");
    img.src = form.img;
    img.alt = form.label;
    img.width = isHero ? 720 : 340;
    img.height = isHero ? 405 : 180;
    img.loading = isHero ? "eager" : "lazy";
    img.decoding = isHero ? "sync" : "async";
    img.sizes = isHero ? "(max-width: 720px) 100vw, 720px" : "(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw";
    if (isHero) img.fetchPriority = "high";
    if (!isHero) img.style.opacity = "0";
    (function(theImg, thePlaceholder, hero) {
        theImg.onload = function() {
            if (!hero) theImg.style.opacity = "1";
            thePlaceholder.style.opacity = "0";
            setTimeout(function() { thePlaceholder.remove(); }, 300);
        };
        theImg.onerror = function() {
            thePlaceholder.classList.add("error");
        };
    })(img, placeholder, isHero);

    if (form.price) {
        var priceBadge = document.createElement("span");
        priceBadge.className = "tile-price-badge";
        priceBadge.textContent = form.price;
        imageWrap.appendChild(priceBadge);
    }

    imageWrap.appendChild(placeholder);
    imageWrap.appendChild(img);

    if (form.label) {
        var gradient = document.createElement("div");
        gradient.className = "gradient-overlay";
        var titleOverlay = document.createElement("div");
        titleOverlay.className = "tile-title-overlay";
        titleOverlay.innerHTML = '<span class="tile-title-text">' + form.label + '</span>';
        imageWrap.appendChild(gradient);
        imageWrap.appendChild(titleOverlay);
    }

    var body = document.createElement("div");
    body.className = "tile-body";

    var tagline = document.createElement("p");
    tagline.className = "tile-tagline";
    tagline.textContent = form.tagline || "";

    var desc = document.createElement("p");
    desc.className = "tile-description";
    desc.textContent = form.description || "";

    var cta = document.createElement("span");
    cta.className = "tile-cta";
    cta.textContent = "Donate now";

    body.appendChild(tagline);
    body.appendChild(desc);
    body.appendChild(cta);

    card.appendChild(imageWrap);
    card.appendChild(body);

    return card;
}

// Query string forwarded onto secure form URLs. Drops page-routing params
// and strips hyphens from utm_source (Neon CRM source: ig-aarti → igaarti).
function getForwardedQueryString(searchParams) {
    var params = new URLSearchParams(searchParams || window.location.search);
    params.delete("form");
    params.delete("opportunity");
    params.delete("seva");
    params.delete("auto");
    params.delete("c");
    var utmSource = params.get("utm_source");
    if (utmSource && utmSource.indexOf("-") !== -1) {
        params.set("utm_source", utmSource.replace(/-/g, ""));
    }
    var qs = params.toString();
    return qs ? ("?" + qs) : "";
}

function renderTiles(urlType) {
    document.body.setAttribute("data-theme", urlType);

    var heroContainer = document.getElementById("heroTile");
    var container = document.getElementById("donationTiles");
    if (heroContainer) heroContainer.innerHTML = "";
    if (container) container.innerHTML = "";

    var queryString = getForwardedQueryString();

    var entries = getOrderedDonationEntries();

    if (entries.length > 0 && heroContainer) {
        heroContainer.appendChild(buildCard(entries[0][1], urlType, queryString, true));
    }

    var startIdx = heroContainer ? 1 : 0;
    for (var i = startIdx; i < entries.length; i++) {
        container.appendChild(buildCard(entries[i][1], urlType, queryString, false));
    }
}

var prefetchedImages = {};

function getOrderedDonationEntries() {
    var entries = Object.entries(getDonationForms());
    var urlParams = new URLSearchParams(window.location.search);
    var priorityKey = urlParams.get("seva") || urlParams.get("opportunity") || urlParams.get("form");
    if (!priorityKey) return entries;

    var originalOrder = entries.slice();
    entries.sort(function(a, b) {
        if (a[0] === priorityKey) return -1;
        if (b[0] === priorityKey) return 1;
        return originalOrder.findIndex(function(x) { return x[0] === a[0]; })
             - originalOrder.findIndex(function(x) { return x[0] === b[0]; });
    });
    return entries;
}

function prefetchHeroImage() {
    var entries = getOrderedDonationEntries();
    if (entries.length === 0) return;
    var heroForm = entries[0][1];
    if (!prefetchedImages[heroForm.img]) {
        var img = new Image();
        img.src = heroForm.img;
        img.fetchPriority = "high";
        prefetchedImages[heroForm.img] = true;
    }
}

function prefetchRemainingImages() {
    var entries = Object.entries(getDonationForms());
    for (var i = 1; i < entries.length; i++) {
        var form = entries[i][1];
        if (!prefetchedImages[form.img]) {
            var img = new Image();
            img.src = form.img;
            prefetchedImages[form.img] = true;
        }
    }
}

// Uses dns-prefetch (NOT preconnect) to avoid Lighthouse "too many preconnect" warning.
// HTML already has <=4 preconnects for critical origins (fonts, CDN, image host).
// Deduplicates by origin so each domain gets only one dns-prefetch link.
function preconnectFormUrls() {
    var seen = {};
    var entries = Object.entries(getDonationForms());
    for (var i = 0; i < entries.length; i++) {
        var form = entries[i][1];
        ["vpf", "ihf"].forEach(function(type) {
            try {
                var origin = new URL(form[type]).origin;
                if (!seen[origin]) {
                    seen[origin] = true;
                    var link = document.createElement("link");
                    link.rel = "dns-prefetch";
                    link.href = origin;
                    document.head.appendChild(link);
                }
            } catch(e) {}
        });
    }
}


var employerSuggestions = (function() {
    var all = vpfEmployerList.concat(matchingSupportedList);
    var unique = all.filter(function(v, i, a) { return a.indexOf(v) === i; });
    var filtered = unique.filter(function(name) {
        var lower = name.toLowerCase();
        return !unique.some(function(other) {
            var otherLower = other.toLowerCase();
            return otherLower !== lower && otherLower.length < lower.length && lower.indexOf(otherLower) !== -1;
        });
    });
    filtered.sort(function(a, b) { return a.localeCompare(b); });
    return filtered;
})();

var isMobile = window.matchMedia("(max-width: 768px)").matches;

function attachAutocomplete(input) {
    if (isMobile) return;
    var dlId = "dl_" + Math.random().toString(36).substr(2, 6);
    var dl = document.createElement("datalist");
    dl.id = dlId;
    input.setAttribute("list", dlId);
    input.setAttribute("autocomplete", "off");
    input.parentNode.appendChild(dl);
    input.addEventListener("input", function() {
        dl.innerHTML = "";
        var val = input.value.trim();
        if (val.length < 2) return;
        var lower = val.toLowerCase();
        if (employerSuggestions.some(function(n) { return n.toLowerCase() === lower; })) return;
        employerSuggestions.forEach(function(name) {
            if (name.toLowerCase().indexOf(lower) !== -1) {
                var opt = document.createElement("option");
                opt.value = name;
                dl.appendChild(opt);
            }
        });
    });
}

/** Neon CRM company on the signed-in account wins over cookie/localStorage. */
function applyEmployerFromOAuth(employer) {
    if (!employer || !employer.trim()) return;
    var name = employer.trim();
    setEmployerCookie(name);
    localStorage.setItem("ihf_employer_name", name);
    currentUrlType = getUrlTypeForEmployer(name);
    showBanner(name);
    renderTiles(currentUrlType);
}

window.applyKbmEmployerFromOAuth = applyEmployerFromOAuth;

window.addEventListener("kbmDonorOAuthEmployer", function(e) {
    if (e.detail && e.detail.employer) {
        applyEmployerFromOAuth(e.detail.employer);
    }
});

window.addEventListener("kbmDonorOAuthCampaign", function() {
    /* URL already updated by donor-login-bar; reload campaign-driven UI if matcher ran early. */
    var params = new URLSearchParams(window.location.search);
    var storedName = getStoredEmployer();
    if (storedName && storedName.trim()) {
        currentUrlType = getUrlTypeForEmployer(storedName);
        showBanner(storedName);
        renderTiles(currentUrlType);
    }
});

(function init() {

    function revealPage() {
        var wrap = document.getElementById("donationPageWrap");
        if (wrap) wrap.style.opacity = "1";
    }

    try {
        prefetchHeroImage();

        var params = new URLSearchParams(window.location.search);

        var companyParam = params.get("c");
        if (companyParam && companyParam.trim()) {
            var existing = getStoredEmployer();
            if (!existing || !existing.trim()) {
                setEmployerCookie(companyParam.trim());
                localStorage.setItem("ihf_employer_name", companyParam.trim());
            }
        }

        var storedName = getStoredEmployer();
        if (storedName && storedName.trim()) {
            currentUrlType = getUrlTypeForEmployer(storedName);

            var targetKey = params.get("seva") || params.get("opportunity") || params.get("form");
            var forms = getDonationForms();
            var targetForm = targetKey ? forms[targetKey] || null : null;
            var autoRedirect = params.get("auto") === "true" || !!targetForm;
            if (autoRedirect) {
                if (!targetForm) {
                    var entries = Object.entries(forms);
                    if (entries.length > 0) targetForm = entries[0][1];
                }
                if (!targetForm) { autoRedirect = false; }
            }
            if (autoRedirect && targetForm) {
                var qs = getForwardedQueryString(params);
                try {
                    (window.top || window).location.href = targetForm[currentUrlType] + qs;
                } catch (navErr) {
                    window.location.href = targetForm[currentUrlType] + qs;
                }
                return;
            }

            showBanner(storedName);
            renderTiles(currentUrlType);
        } else {
            currentUrlType = "ihf";
            renderTiles("ihf");

            // First-time visitor (no employer stored): auto-open the employer
            // input on the hero tile so they don't need an extra click.
            // DO NOT TOUCH — this causes some CLS but is a deliberate UX choice.
            // Lighthouse flags it; the tradeoff is accepted for better first-visit UX.
            var heroCard = document.querySelector("#heroTile .tile");
            if (heroCard) {
                var allEntries = getOrderedDonationEntries();
                if (allEntries.length > 0) {
                    showInlineEmployerInput(heroCard, allEntries[0][1], getForwardedQueryString());
                }
            }
        }
    } catch (e) { /* ensure page is visible even if something fails */ }

    revealPage();

    if (window.requestIdleCallback) {
        requestIdleCallback(prefetchRemainingImages);
        requestIdleCallback(preconnectFormUrls);
    } else {
        setTimeout(prefetchRemainingImages, 200);
        setTimeout(preconnectFormUrls, 400);
    }

    window.addEventListener("pageshow", function(e) {
        if (e.persisted) {
            resetNavigating();
            revealPage();
            var name = getStoredEmployer();
            if (name && name.trim()) {
                currentUrlType = getUrlTypeForEmployer(name);
                showBanner(name);
                renderTiles(currentUrlType);
            }
        }
    });

    // When user returns to this tab after opening a tile in a new tab,
    // reset the navigating lock so tiles are clickable again.
    document.addEventListener("visibilitychange", function() {
        if (!document.hidden && navigating) {
            resetNavigating();
        }
    });

    try {
        if (window !== window.top) {
            notifyIframeHeight();
            setTimeout(notifyIframeHeight, 500);
            setTimeout(notifyIframeHeight, 2000);
        }
    } catch(e) {}
})();
