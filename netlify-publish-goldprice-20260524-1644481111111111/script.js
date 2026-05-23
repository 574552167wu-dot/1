const siteConfig = {
  siteName: "良辰臻品黄金回收(新一城店)",
  phone: "15580053499",
  phoneDisplay: "155 8005 3499",
  wechat: "155 8005 3499",
  address: "汕头市龙湖区长江路23号新一城商业中心F1层良辰臻品(金包银)",
  hours: "周一至周日 09:00 - 23:00",
  mapUrl:
    "https://uri.amap.com/search?keyword=%E8%89%AF%E8%BE%B0%E8%87%BB%E5%93%81(%E9%87%91%E5%8C%85%E9%93%B6)%20%E6%B1%95%E5%A4%B4%E5%B8%82%E9%BE%99%E6%B9%96%E5%8C%BA%E9%95%BF%E6%B1%9F%E8%B7%AF23%E5%8F%B7%E6%96%B0%E4%B8%80%E5%9F%8E%E5%95%86%E4%B8%9A%E4%B8%AD%E5%BF%83F1%E5%B1%82",
  services: [
    {
      initial: "金",
      title: "黄金回收",
      text: "金条、金币、足金首饰、旧金饰等，到店检测后按当天行情报价。",
      variant: "gold",
    },
    {
      initial: "铂",
      title: "铂金回收",
      text: "铂金戒指、项链、吊坠等贵金属饰品，现场称重确认。",
      variant: "platinum",
    },
    {
      initial: "K",
      title: "K金回收",
      text: "18K金、22K金及镶嵌类饰品，根据成色和重量综合评估。",
      variant: "karat",
    },
    {
      initial: "钻",
      title: "钻石回收",
      text: "钻戒、裸钻及镶嵌饰品，结合证书、品质和市场情况报价。",
      variant: "diamond",
    },
    {
      initial: "表",
      title: "名表奢品",
      text: "名表、包袋及部分奢侈品可先咨询，确认品类后到店评估。",
      variant: "watch",
    },
  ],
};

function applySiteConfig(config) {
  document.title = `${config.siteName} | 当面验金 透明报价`;

  document.querySelectorAll("[data-site-name]").forEach((node) => {
    node.textContent = config.siteName;
  });

  document.querySelectorAll("[data-phone-link]").forEach((node) => {
    node.setAttribute("href", `tel:${config.phone}`);
  });

  document.querySelectorAll("[data-phone-text]").forEach((node) => {
    node.textContent = config.phoneDisplay;
  });

  document.querySelectorAll("[data-map-link]").forEach((node) => {
    node.setAttribute("href", config.mapUrl);
  });

  const wechat = document.querySelector("[data-wechat]");
  if (wechat) wechat.textContent = config.wechat;

  const address = document.querySelector("[data-address]");
  if (address) address.textContent = config.address;

  const hours = document.querySelector("[data-hours]");
  if (hours) hours.textContent = config.hours;

  const serviceGrid = document.querySelector("[data-services]");
  if (!serviceGrid) return;

  serviceGrid.innerHTML = config.services
    .map(
      (service) => `
        <article class="service-card">
          ${service.variant ? `<span class="service-bg service-bg-${service.variant}" aria-hidden="true"></span>` : ""}
          <span aria-hidden="true">${service.initial}</span>
          <h3>${service.title}</h3>
          <p>${service.text}</p>
        </article>
      `,
    )
    .join("");
}

applySiteConfig(siteConfig);
