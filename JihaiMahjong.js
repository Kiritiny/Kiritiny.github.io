(() => {
  const tileSymbols = ["🀀", "🀁", "🀂", "🀃", "🀆", "🀅", "🀄"];
  const tileNames = ["東", "南", "西", "北", "白", "發", "中"];
  const handRow = document.querySelector("#jihai-hand");
  const resultRow = document.querySelector("#jihai-result");

  if (!handRow || !resultRow) return;

  const randomTile = () => Math.floor(Math.random() * tileNames.length);

  function getYakuman(initialCounts, totalCounts) {
    const yaku = [];
    const pairCount = totalCounts.filter((count) => count === 2).length;
    const tripletCount = totalCounts.filter((count) => count === 3).length;

    if (pairCount === 7) {
      yaku.push("大七星", " ");
    }

    if (tripletCount === 4 && pairCount === 1) {
      yaku.push("四暗刻 ");

      const dragonTotal = totalCounts[4] + totalCounts[5] + totalCounts[6];
      const windTotal = totalCounts[0] + totalCounts[1] + totalCounts[2] + totalCounts[3];

      if (dragonTotal === 9) yaku.push("大三元 ");
      if (windTotal === 11) yaku.push("小四喜 ");
      if (windTotal === 12) yaku.push("大四喜", " ");
    }

    const initialTripletCount = initialCounts.filter((count) => count === 3).length;
    if (initialTripletCount === 4 && pairCount === 1) {
      const fourConcealedTripletsIndex = yaku.indexOf("四暗刻 ");
      if (fourConcealedTripletsIndex !== -1) yaku.splice(fourConcealedTripletsIndex, 1);
      yaku.push("四暗刻単騎", " ");
    }

    return yaku;
  }

  function formatResult(yaku) {
    if (yaku.length === 0) return "役なし　チョンボ！ｗ";

    const ranks = ["", "三倍役満", "四倍役満", "五倍役満", "六倍役満"];
    const rank = ranks[yaku.length] ?? "役満";
    return `${rank}${"😮".repeat(yaku.length + 2)}　天和 字一色 ${yaku.join("")}`;
  }

  function appendTile(symbol) {
    const tile = document.createElement("span");
    tile.className = "jihai-symbol";
    tile.textContent = symbol;
    tile.setAttribute("aria-hidden", "true");
    handRow.append(tile);
  }

  function showRandomResult() {
    const initialCounts = Array(tileNames.length).fill(0);
    let dealtTiles = 0;

    while (dealtTiles < 13) {
      const tile = randomTile();
      if (initialCounts[tile] < 3) {
        initialCounts[tile] += 1;
        dealtTiles += 1;
      }
    }

    let tsumoTile = randomTile();
    while (initialCounts[tsumoTile] >= 3) tsumoTile = randomTile();

    handRow.replaceChildren();
    const handLabel = initialCounts.flatMap((count, tile) => Array(count).fill(tileNames[tile])).join(" ");

    for (let tile = 0; tile < tileNames.length; tile += 1) {
      for (let copy = 0; copy < initialCounts[tile]; copy += 1) {
        appendTile(tileSymbols[tile]);
      }
    }

    const drawMark = document.createElement("span");
    drawMark.className = "jihai-draw-mark";
    drawMark.setAttribute("aria-hidden", "true");
    handRow.append(drawMark);

    const tsumoTileElement = document.createElement("span");
    tsumoTileElement.className = "jihai-symbol jihai-tsumo";
    tsumoTileElement.setAttribute("aria-hidden", "true");
    handRow.append(tsumoTileElement);

    function updateTsumo() {
      tsumoTileElement.textContent = tileSymbols[tsumoTile];
      handRow.setAttribute("aria-label", `配牌 ${handLabel}、ツモ ${tileNames[tsumoTile]}`);
      const totalCounts = [...initialCounts];
      totalCounts[tsumoTile] += 1;
      resultRow.textContent = formatResult(getYakuman(initialCounts, totalCounts));
    }

    tsumoTileElement.addEventListener("click", () => {
      const candidates = initialCounts
        .map((count, tile) => count < 3 && tile !== tsumoTile ? tile : -1)
        .filter((tile) => tile !== -1);
      tsumoTile = candidates[Math.floor(Math.random() * candidates.length)];
      updateTsumo();
    });

    updateTsumo();
  }

  showRandomResult();
})();
