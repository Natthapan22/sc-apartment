(function (root) {
  function enabledLevels(config) {
    return (config.roomLevels || []).filter(function (level) {
      return level.enabled;
    });
  }

  function monthlyRent(level, contractMonths) {
    if (contractMonths === 12) return Number(level.yearlyRent);
    return Number(level.shortTerm[contractMonths]);
  }

  function quote(config, levelId, contractMonths) {
    var levels = enabledLevels(config);
    var level = levels.find(function (item) {
      return item.id === levelId;
    }) || levels[0];
    var rent = monthlyRent(level, contractMonths);
    var advanceMonths = Number(config.pricing.advanceMonths);
    var advance = rent * advanceMonths;
    var depositMonths = Number(config.pricing.depositMonths);
    var depositNumber = null;
    if (depositMonths > 0) depositNumber = rent * depositMonths;
    else if (typeof config.pricing.depositAmount === "number") depositNumber = config.pricing.depositAmount;
    var total = depositNumber == null ? null : advance + depositNumber;
    return {
      level: level,
      contractMonths: contractMonths,
      rent: rent,
      advanceMonths: advanceMonths,
      advance: advance,
      deposit: depositNumber,
      total: total,
      yearlyNote: contractMonths === 12 && !!level.yearlyRentNote,
      electricPerUnit: config.pricing.electricPerUnit,
      waterPerUnit: config.pricing.waterPerUnit,
    };
  }

  root.SC_CALC = {
    enabledLevels: enabledLevels,
    quote: quote,
  };
})(typeof window !== "undefined" ? window : globalThis);
