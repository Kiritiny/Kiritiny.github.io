(() => {
  const display = document.querySelector("#access-count");
  if (!display) return;

  const key = "kiritiny_github_io_homepage_20261225";
  const isPublished = location.hostname === "kiritiny.github.io" &&
    (location.pathname === "/" || location.pathname === "/index.html");
  const endpoint = `https://countapi.mileshilliard.com/api/v1/${isPublished ? "hit" : "get"}/${key}`;

  function showCount(value) {
    const digits = String(value).padStart(6, "0");
    display.textContent = digits;
    display.setAttribute("aria-label", `通算読み込み回数 ${value} 回`);
    if (digits.length > 6) {
      display.style.setProperty("--counter-font-size", `${1.35 * 6 / digits.length}rem`);
    }
  }

  // Local previews only read the published count. A failed hit is never retried,
  // since the service may already have recorded it.
  fetch(endpoint, { cache: "no-store", referrerPolicy: "no-referrer" })
    .then(async (response) => {
      if (!isPublished && response.status === 404) return 0;
      if (!response.ok) throw new Error("Counter unavailable");
      const data = await response.json();
      const value = Number(data.value);
      if (!Number.isSafeInteger(value) || value < 0) throw new Error("Invalid count");
      return value;
    })
    .then(showCount)
    .catch(() => {
      display.textContent = "------";
      display.setAttribute("aria-label", "通算読み込み回数を取得できませんでした");
    });
})();
