// Sean's picks render dynamically in Discover, his feed, and his About gallery.
const seanVideos = [
  {
    title: "Rushing is Meta, and Here are ALL the Reasons Why...",
    url: "https://youtu.be/e0mlIqq-3CU?si=4tiaRaecB-6WEiRj",
    id: "e0mlIqq-3CU",
  },
  {
    title: "Every ‘Squad’ Explained in Clash of Clans!",
    url: "https://youtu.be/Vs3FDbCWR04?si=eBT10KKOJeGlmP65",
    id: "Vs3FDbCWR04",
  },
  {
    title: "GETTING MY DUELIST READY FOR PRO VCT ?! | T1 TenZ",
    url: "https://youtu.be/cfXDaojD6eg?si=2ZHu7aGtyOKy0_Bd",
    id: "cfXDaojD6eg",
  },
  {
    title: "MY FIRST GAME AS A T1 PRO PLAYER !!! | TenZ",
    url: "https://youtu.be/3deW4RFOqqI?si=vfwQoZLgr-EZHZ0s",
    id: "3deW4RFOqqI",
  },
  {
    title: "Terraria, But I'm Wukong...",
    url: "https://youtu.be/YbMBXCLVQ2s?si=eWYQqQMJ1klLc2VJ",
    id: "YbMBXCLVQ2s",
  },
  {
    title: "Beating MASTER MODE Terraria With ONLY NEW/REWORKED MAGE!",
    url: "https://youtu.be/sDZYEzPXIEQ?si=sJlpIMBlkU1-YttM",
    id: "sDZYEzPXIEQ",
  },
  {
    title: "Mecha BREAK | Part 1: Awesome Free to Play Mech Multiplayer Game",
    url: "https://www.youtube.com/live/p2zOvQyQiS4?si=8z_Txa7QytI4kXcz",
    id: "p2zOvQyQiS4",
  },
  {
    title: "Flying on the new FALCON - CloudPiercer in Mecha Break / Solo PvP #5",
    url: "https://youtu.be/8coCg3fD6K4?si=ugu3B2q01zYS02gr",
    id: "8coCg3fD6K4",
  },
  {
    title: "Learn Intuitive F2L [Beginner CFOP]",
    url: "https://youtu.be/ReOZZHscIGk?si=T1vXqRu7NKXjQUoP",
    id: "ReOZZHscIGk",
  },
  {
    title: "How To Turn 4 Algs You Already Know Into 20+ ZBLLs",
    url: "https://youtu.be/h0cmrhwuUL4?si=nPZlZfeeAXForS7N",
    id: "h0cmrhwuUL4",
  },
];
const fitzVideos = [
  {
    title: "YOU HAVE NO IDEA HOW GOOD THE BIG THREE WAS",
    url: "https://youtu.be/XWbZxcbk_o0",
    id: "XWbZxcbk_o0",
  },
  {
    title: "The real Jon Snow",
    url: "https://youtu.be/qSy2uaJ7ecU",
    id: "qSy2uaJ7ecU",
  },
  {
    title: "The War of the Bucket - OverSimplified",
    url: "https://youtu.be/Cln0J87vulU",
    id: "Cln0J87vulU",
  },
  {
    title: "Marble Race: MARBLE LEAGUE 2026 - All Events",
    url: "https://youtu.be/KcygF0N504E",
    id: "KcygF0N504E",
  },
  {
    title: "The Battle of Waterloo",
    url: "https://youtu.be/dCt7NYI4_00",
    id: "dCt7NYI4_00",
  },
  {
    title: "The Most Critical 10 Minutes of the D-day Invasion",
    url: "https://youtu.be/Ue2uy53x8Yk",
    id: "Ue2uy53x8Yk",
  },
  {
    title: "How Dune explains political power",
    url: "https://youtu.be/84er5b6v8wc",
    id: "84er5b6v8wc",
  },
  {
    title: "The Most “Normal” GTA Game",
    url: "https://youtu.be/BepltTmFgqs",
    id: "BepltTmFgqs",
  },
  {
    title: "Verstappen.exe",
    url: "https://youtu.be/VnfAdGTUaBc",
    id: "VnfAdGTUaBc",
  },
  {
    title: "2011 Dirk Nowitzki was a GOD",
    url: "https://youtu.be/oOgthYtU3UI",
    id: "oOgthYtU3UI",
  },
];
const johnVideos = [
  {
    title: "1000 Players Simulate Minecraft's Deadliest Containment Zone...",
    url: "https://youtu.be/KnlAF_djhdc",
    id: "KnlAF_djhdc",
  },
  {
    title: "5 Day's Solo Island Survival (No Food, Water, or Shelter)",
    url: "https://youtu.be/ZgSdKNi6LTU",
    id: "ZgSdKNi6LTU",
  },
  {
    title: "200 Players Simulate THE PURGE in Minecraft...",
    url: "https://youtu.be/1IW-8X27IWk",
    id: "1IW-8X27IWk",
  },
  {
    title: "$250,000 Hunger Games in Real Life",
    url: "https://youtu.be/q6fgVVmdpgY",
    id: "q6fgVVmdpgY",
  },
  {
    title: "For Sale! | Mr. Bean Animated Season 3 | Full Episodes | Mr. Bean",
    url: "https://youtu.be/_fNQHr37pa4",
    id: "_fNQHr37pa4",
  },
  {
    title: "What Did Ancient Humans Actually Do All Day?",
    url: "https://youtu.be/49_Ph2q6uIM",
    id: "49_Ph2q6uIM",
  },
  {
    title: "Stranded in Alaska's Rainforest - 3 Day Solo Camping",
    url: "https://youtu.be/o6zb6_TTVWo",
    id: "o6zb6_TTVWo",
  },
  {
    title: "The ENTIRE History of Rome[No AI]",
    url: "https://youtu.be/EHLI2WZUtXs",
    id: "EHLI2WZUtXs",
  },
];
const seanName = "Sean Levin Causaren";
const seanAvatar = "assets/sean-avatar.png";
const fitzName = "Fitz Francis Lilam";
const fitzAvatar = "assets/fitz-avatar.png";
const johnName = "John Carl Bernardez";
const johnAvatar = "assets/john-avatar.jpg";
const homeVideoGrid = document.querySelector(".home-video-grid");
const seanPanelVideoGrid = document.querySelector(".sean-video-grid");
const seanPortfolioVideoGrid = document.querySelector(".sean-portfolio-video-grid");
const fitzPanelVideoGrid = document.querySelector(".fitz-video-grid");
const fitzPortfolioVideoGrid = document.querySelector(".fitz-portfolio-video-grid");
const johnPanelVideoGrid = document.querySelector(".john-video-grid");
const johnPortfolioVideoGrid = document.querySelector(".john-portfolio-video-grid");
const brittPortfolioVideoGrid = document.querySelector(".britt-portfolio-video-grid");
const yasminPortfolioVideoGrid = document.querySelector(".yasmin-portfolio-video-grid");
if (
  !homeVideoGrid
  || !seanPanelVideoGrid
  || !seanPortfolioVideoGrid
  || !fitzPanelVideoGrid
  || !fitzPortfolioVideoGrid
  || !johnPanelVideoGrid
  || !johnPortfolioVideoGrid
  || !brittPortfolioVideoGrid
  || !yasminPortfolioVideoGrid
) {
  throw new Error("A profile video collection is incomplete.");
}

function createCreatorVideoCard(video, creatorName, profileId, avatarPath, includeCurator) {
  const card = document.createElement("article");
  card.className = "video-card";
  card.dataset.creatorName = creatorName;
  card.dataset.saveId = video.saveId;

  const thumbnail = document.createElement("a");
  thumbnail.className = "thumbnail";
  thumbnail.href = video.url;
  thumbnail.target = "_blank";
  thumbnail.rel = "noopener noreferrer";
  thumbnail.setAttribute(
    "aria-label",
    `Watch ${video.title} on YouTube (opens in a new tab)`,
  );

  const image = document.createElement("img");
  image.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
  image.alt = `Thumbnail for ${video.title}`;
  image.loading = "lazy";
  thumbnail.append(image);

  const videoType = document.createElement("span");
  videoType.className = "duration";
  videoType.textContent = "VIDEO";
  thumbnail.append(videoType);

  const titleRow = document.createElement("div");
  titleRow.className = "video-title-row";
  const heading = document.createElement("h3");
  const titleLink = document.createElement("a");
  titleLink.href = video.url;
  titleLink.target = "_blank";
  titleLink.rel = "noopener noreferrer";
  titleLink.textContent = video.title;
  heading.append(titleLink);
  const more = document.createElement("span");
  more.className = "more";
  more.setAttribute("aria-hidden", "true");
  more.textContent = "⋮";
  titleRow.append(heading, more);

  const channel = document.createElement("p");
  channel.className = "channel";
  channel.textContent = "YouTube";
  const stats = document.createElement("p");
  stats.className = "stats";
  stats.textContent = `Picked by ${creatorName}`;

  card.append(thumbnail, titleRow, channel, stats);

  if (includeCurator) {
    const curator = document.createElement("label");
    curator.className = "video-curator";
    curator.htmlFor = profileId;
    const avatar = document.createElement("img");
    avatar.src = avatarPath;
    avatar.alt = "";
    const name = document.createElement("span");
    const strong = document.createElement("strong");
    strong.textContent = creatorName;
    name.append(strong);
    const arrow = document.createElement("span");
    arrow.className = "curator-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    curator.append(avatar, name, arrow);
    card.append(curator);
  }

  return card;
}

seanVideos.forEach((video, index) => {
  video.saveId = `save-sean-${index + 1}`;
  homeVideoGrid.append(
    createCreatorVideoCard(video, seanName, "profile-sean", seanAvatar, true),
  );
  seanPanelVideoGrid.append(
    createCreatorVideoCard(video, seanName, "profile-sean", seanAvatar, false),
  );
});

fitzVideos.forEach((video, index) => {
  video.saveId = `save-fitz-${index + 1}`;
  homeVideoGrid.append(
    createCreatorVideoCard(video, fitzName, "profile-fitz", fitzAvatar, true),
  );
  fitzPanelVideoGrid.append(
    createCreatorVideoCard(video, fitzName, "profile-fitz", fitzAvatar, false),
  );
});

johnVideos.forEach((video, index) => {
  video.saveId = `save-john-${index + 1}`;
  homeVideoGrid.append(
    createCreatorVideoCard(video, johnName, "profile-john", johnAvatar, true),
  );
  johnPanelVideoGrid.append(
    createCreatorVideoCard(video, johnName, "profile-john", johnAvatar, false),
  );
});

// Britt's picks populate the matching static cards across the page.
const brittVideos = [
  {
    title: "Trapping Youtubers in my Horror Hotel in Minecraft",
    url: "https://youtu.be/xEHAm9mw0rs?si=nmHAbRzhW7HFsxBQ",
    thumbnail: "assets/britt-video-1.jpg",
    saveId: "save-0",
  },
  {
    title: "Destroying A World That Doesn't Exist",
    url: "https://youtu.be/NnTycJg1MIo?si=3Mxq4d6JzpkNxH_v",
    thumbnail: "assets/britt-video-2.jpg",
    saveId: "save-2",
  },
  {
    title: "tommy. - mechanical corpse (ft. GUMI)",
    url: "https://youtu.be/Bn0vyXyQ_Zo?si=-jhvah8x1xxi6M5l",
    thumbnail: "assets/britt-video-3.jpg",
    saveId: "save-4",
  },
  {
    title: "EPIC: The Musical - FULL MOVIE (with Canon Animations and Subtitles)",
    url: "https://youtu.be/jJ9vtKtilG8?si=wPvkQqePTJD_oK-E",
    thumbnail: "assets/britt-video-4.jpg",
    saveId: "save-6",
  },
  {
    title: "In Space with Markiplier: Part 1",
    url: "https://youtu.be/j64oZLF443g?si=kqDoBq0McWNPy8pE",
    thumbnail: "assets/britt-video-5.jpg",
    saveId: "save-8",
  },
  {
    title: "Hollow Knight: Silksong Any% Speedrun in 59 Minutes",
    url: "https://youtu.be/maoEg4gssqM?si=SWFRz9TS4z_KSt75",
    thumbnail: "https://i.ytimg.com/vi/maoEg4gssqM/hqdefault.jpg",
    saveId: "save-10",
  },
  {
    title: "The Search For The White Rider",
    url: "https://youtu.be/PoNyCyUdH3Q?si=yKhNv4AYRHAxruR7",
    thumbnail: "https://i.ytimg.com/vi/PoNyCyUdH3Q/hqdefault.jpg",
    saveId: "save-12",
  },
  {
    title: "What We Couldn’t Save // Sage & Viper Story Cinematic - VALORANT",
    url: "https://youtu.be/Uzmv6sNKZhs?si=qEAfZWctj29V4cg2",
    thumbnail: "https://i.ytimg.com/vi/Uzmv6sNKZhs/hqdefault.jpg",
    saveId: "save-14",
  },
  {
    title: "Something Is Very Wrong Inside Neptune",
    url: "https://youtu.be/or7HNFrK3Lg?si=f7nHHoBfRnrOQNMg",
    thumbnail: "https://i.ytimg.com/vi/or7HNFrK3Lg/hqdefault.jpg",
    saveId: "save-16",
  },
  {
    title: "WHITEPINE (FULL SERIES)",
    url: "https://youtu.be/7yXkBarBFZQ?si=QKjFypgGxkS3b2rh",
    thumbnail: "https://i.ytimg.com/vi/7yXkBarBFZQ/hqdefault.jpg",
    saveId: "save-18",
  },
];
const brittName = "Britt John C. Bagotchay";
const brittAvatar = "assets/britt-avatar.jpg";

function updateBrittCards(cards) {
  if (cards.length !== brittVideos.length) {
    throw new Error(`Expected ${brittVideos.length} Britt video cards, found ${cards.length}.`);
  }

  cards.forEach((card, index) => {
    const video = brittVideos[index];

    const thumbnail = card.querySelector(".thumbnail");
    const title = card.querySelector(".video-title-row h3");
    if (!thumbnail || !title) {
      throw new Error("A Britt video card is missing its thumbnail or title.");
    }

    const link = document.createElement("a");
    link.className = "thumbnail";
    link.href = video.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Watch ${video.title} on YouTube (opens in a new tab)`);

    const image = document.createElement("img");
    image.src = video.thumbnail;
    image.alt = `Thumbnail for ${video.title}`;
    link.append(image);
    thumbnail.replaceWith(link);
    title.textContent = video.title;

    const channel = card.querySelector(".channel");
    if (channel) {
      channel.textContent = "YouTube";
    }

    const stats = card.querySelector(".stats");
    if (stats) {
      stats.textContent = `Curated by ${brittName}`;
    }

    const curator = card.querySelector('.video-curator[for="profile-britt"]');
    if (curator) {
      const curatorName = curator.querySelector("strong");
      if (curatorName) {
        curatorName.textContent = brittName;
      }
      const avatar = curator.querySelector("img");
      if (avatar) {
        avatar.src = brittAvatar;
        avatar.alt = "";
      }
    }

    const saveButton = card.querySelector(".save-button");
    if (saveButton) {
      saveButton.htmlFor = video.saveId;
    }
  });
}

const homeBrittCards = Array.from(
  document.querySelectorAll(".home-video-grid .video-card"),
).filter((card) => card.querySelector('.video-curator[for="profile-britt"]'));
const savedBrittCards = Array.from(
  document.querySelectorAll(".saved-video-grid .video-card"),
).filter((card) => card.querySelector('.video-curator[for="profile-britt"]'));
const brittFeedCards = Array.from(
  document.querySelectorAll(".panel-britt .video-grid .video-card"),
);

updateBrittCards(homeBrittCards);
updateBrittCards(savedBrittCards);
updateBrittCards(brittFeedCards);

document.querySelectorAll(".person-britt img, .panel-britt .profile-portrait, .portfolio-britt .portfolio-intro img").forEach((avatar) => {
  avatar.src = brittAvatar;
});
document.querySelectorAll(".video-curator[for='profile-britt'] strong").forEach((name) => {
  name.textContent = brittName;
});
document.querySelectorAll(".video-curator[for='profile-britt'] img").forEach((avatar) => {
  avatar.src = brittAvatar;
  avatar.alt = "";
});
brittVideos.forEach((video) => {
  const saveControl = document.getElementById(video.saveId);
  if (saveControl) {
    saveControl.setAttribute("aria-label", `Save ${video.title} from ${brittName}`);
  }
});
brittPortfolioVideoGrid.replaceChildren(
  ...Array.from(
    document.querySelectorAll(".panel-britt .video-grid .video-card"),
    (card) => card.cloneNode(true),
  ),
);

// Configure creator saves and synchronize the Saved collection and About galleries.
const yasminNameElement = document.querySelector(".panel-yasmin .creator-profile h1");
const yasminVideoGrid = document.querySelector(".panel-yasmin .video-grid");
const savedVideoGrid = document.querySelector(".saved-video-grid");
const site = document.querySelector(".site");
const appShell = document.querySelector(".app-shell");
if (!yasminNameElement || !yasminVideoGrid || !savedVideoGrid || !site || !appShell) {
  throw new Error("The video saving interface is incomplete.");
}

let nextGeneratedSaveId = 1;

function setupCuratorSaveCard(card) {
  const title = card.querySelector(".video-title-row h3");
  if (!title) {
    throw new Error("A curator video card is missing its title.");
  }

  const creatorPanel = card.closest(".panel-yasmin, .panel-sean, .panel-fitz, .panel-john");
  const creatorNameElement = creatorPanel
    ? creatorPanel.querySelector(".creator-profile h1")
    : null;
  const creatorName = card.dataset.creatorName
    || (creatorNameElement ? creatorNameElement.textContent.trim() : "");
  if (!creatorName) {
    throw new Error("The curator name for a video card is missing.");
  }
  card.dataset.creatorName = creatorName;

  let saveButton = card.querySelector(".save-button");
  let saveId = saveButton ? saveButton.htmlFor : (card.dataset.saveId || "");
  let saveControl = saveId ? document.getElementById(saveId) : null;

  if (!saveId) {
    const savePrefix = creatorPanel && creatorPanel.classList.contains("panel-sean")
      ? "save-sean"
      : creatorPanel && creatorPanel.classList.contains("panel-fitz")
        ? "save-fitz"
        : creatorPanel && creatorPanel.classList.contains("panel-john")
          ? "save-john"
          : "save-yasmin";
    do {
      saveId = `${savePrefix}-${nextGeneratedSaveId}`;
      nextGeneratedSaveId += 1;
    } while (document.getElementById(saveId));
  }

  if (!saveControl) {
    saveControl = document.createElement("input");
    saveControl.className = "state-control save-control";
    saveControl.type = "checkbox";
    saveControl.id = saveId;
    site.insertBefore(saveControl, appShell);
  } else if (saveControl.type !== "checkbox" || !saveControl.classList.contains("save-control")) {
    throw new Error(`The save control "${saveId}" is not a save checkbox.`);
  }

  saveControl.setAttribute(
    "aria-label",
    `Save ${title.textContent.trim()} from ${creatorName}`,
  );

  if (!saveButton) {
    saveButton = document.createElement("label");
    saveButton.className = "save-button";
    saveButton.htmlFor = saveId;

    const icon = document.createElement("img");
    icon.className = "save-icon";
    icon.src = "assets/b3ce2.svg";
    icon.alt = "";

    const unsavedText = document.createElement("span");
    unsavedText.className = "unsaved-text";
    unsavedText.textContent = "Save";

    const savedText = document.createElement("span");
    savedText.className = "saved-text";
    savedText.textContent = "Saved";

    saveButton.append(icon, unsavedText, savedText);
    card.append(saveButton);
  }
}

function observeCuratorGrid(videoGrid) {
  videoGrid.querySelectorAll(".video-card").forEach(setupCuratorSaveCard);
  new MutationObserver((records) => {
    records.forEach((record) => {
      record.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) {
          return;
        }

        if (node.matches(".video-card")) {
          setupCuratorSaveCard(node);
          return;
        }

        node.querySelectorAll(".video-card").forEach(setupCuratorSaveCard);
      });
    });
  }).observe(videoGrid, { childList: true, subtree: true });
}

observeCuratorGrid(yasminVideoGrid);
observeCuratorGrid(seanPanelVideoGrid);
observeCuratorGrid(fitzPanelVideoGrid);
observeCuratorGrid(johnPanelVideoGrid);
yasminPortfolioVideoGrid.replaceChildren(
  ...Array.from(yasminVideoGrid.querySelectorAll(".video-card"), (card) => card.cloneNode(true)),
);
yasminPortfolioVideoGrid.querySelectorAll(".video-card").forEach(setupCuratorSaveCard);
Array.from(homeVideoGrid.querySelectorAll(".video-card"))
  .filter((card) => card.dataset.creatorName === seanName)
  .forEach(setupCuratorSaveCard);
seanPortfolioVideoGrid.replaceChildren(
  ...Array.from(seanPanelVideoGrid.querySelectorAll(".video-card"), (card) => card.cloneNode(true)),
);
seanPortfolioVideoGrid.querySelectorAll(".video-card").forEach(setupCuratorSaveCard);
Array.from(homeVideoGrid.querySelectorAll(".video-card"))
  .filter((card) => card.dataset.creatorName === fitzName)
  .forEach(setupCuratorSaveCard);
fitzPortfolioVideoGrid.replaceChildren(
  ...Array.from(fitzPanelVideoGrid.querySelectorAll(".video-card"), (card) => card.cloneNode(true)),
);
fitzPortfolioVideoGrid.querySelectorAll(".video-card").forEach(setupCuratorSaveCard);
Array.from(homeVideoGrid.querySelectorAll(".video-card"))
  .filter((card) => card.dataset.creatorName === johnName)
  .forEach(setupCuratorSaveCard);
johnPortfolioVideoGrid.replaceChildren(
  ...Array.from(johnPanelVideoGrid.querySelectorAll(".video-card"), (card) => card.cloneNode(true)),
);
johnPortfolioVideoGrid.querySelectorAll(".video-card").forEach(setupCuratorSaveCard);

function cardHasSaveId(card, saveId) {
  return Array.from(card.querySelectorAll(".save-button"))
    .some((button) => button.htmlFor === saveId);
}

function syncSaveControl(saveControl) {
  document.querySelectorAll(".save-button").forEach((button) => {
    if (button.htmlFor === saveControl.id) {
      button.classList.toggle("is-saved", saveControl.checked);
    }
  });

  let savedCard = Array.from(savedVideoGrid.querySelectorAll(".video-card"))
    .find((card) => cardHasSaveId(card, saveControl.id));
  const sourceCard = Array.from(
    document.querySelectorAll(".video-grid:not(.saved-video-grid) .video-card"),
  ).find((card) => cardHasSaveId(card, saveControl.id));

  if (saveControl.checked && !savedCard) {
    if (!sourceCard) {
      throw new Error(`No video card was found for save control "${saveControl.id}".`);
    }

    savedCard = sourceCard.cloneNode(true);
    savedCard.classList.add("saved-video");
    savedVideoGrid.append(savedCard);
  }

  if (savedCard) {
    if (!sourceCard) {
      throw new Error(`No source video was found for save control "${saveControl.id}".`);
    }

    const curator = sourceCard.querySelector(".video-curator");
    const curatorName = curator ? curator.querySelector("strong") : null;
    const curatorAvatar = curator ? curator.querySelector("img") : null;
    let authorName = curatorName ? curatorName.textContent.trim() : "";
    let authorAvatarSrc = curatorAvatar ? curatorAvatar.getAttribute("src") : "";
    const creatorPanel = sourceCard.closest(".panel-yasmin, .panel-sean, .panel-fitz, .panel-john");
    if (!authorName && creatorPanel) {
      const profileName = creatorPanel.querySelector(".creator-profile h1");
      const profilePortrait = creatorPanel.querySelector(".profile-portrait");
      authorName = profileName ? profileName.textContent.trim() : "";
      authorAvatarSrc = profilePortrait ? profilePortrait.getAttribute("src") : "";
    }
    const stats = savedCard.querySelector(".stats");
    if (!authorName || !authorAvatarSrc || !stats) {
      throw new Error(`The author could not be displayed for saved video "${saveControl.id}".`);
    }

    const authorAvatar = document.createElement("img");
    authorAvatar.className = "saved-author-avatar";
    authorAvatar.src = authorAvatarSrc;
    authorAvatar.alt = "";

    const authorLabel = document.createElement("span");
    authorLabel.className = "saved-author-name";
    authorLabel.textContent = authorName;

    stats.classList.add("saved-author");
    stats.replaceChildren(authorAvatar, authorLabel);
    savedCard.classList.toggle("is-saved", saveControl.checked);
  }
}

document.querySelectorAll(".save-control").forEach(syncSaveControl);

const notificationToggle = document.getElementById("notification-toggle");
const notificationPanel = document.getElementById("notification-panel");
const notificationClose = document.getElementById("notification-close");
const notificationWrap = document.querySelector(".notification-wrap");
if (
  !notificationToggle ||
  !notificationPanel ||
  !notificationClose ||
  !notificationWrap
) {
  throw new Error("The notifications interface is incomplete.");
}

const setNotificationPanelOpen = (open) => {
  notificationPanel.hidden = !open;
  notificationToggle.setAttribute("aria-expanded", String(open));
};

notificationToggle.addEventListener("click", () => {
  setNotificationPanelOpen(notificationPanel.hidden);
});
notificationClose.addEventListener("click", () => {
  setNotificationPanelOpen(false);
  notificationToggle.focus();
});
document.addEventListener("click", (event) => {
  if (
    !notificationPanel.hidden &&
    event.target instanceof Node &&
    !notificationWrap.contains(event.target)
  ) {
    setNotificationPanelOpen(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !notificationPanel.hidden) {
    setNotificationPanelOpen(false);
    notificationToggle.focus();
  }
});

const sidebarToggle = document.getElementById("sidebar-hidden");
const sidebar = document.querySelector(".sidebar");
const menuButton = document.querySelector(".menu-button");
const mobileSidebarQuery = window.matchMedia("(max-width: 760px)");
if (!sidebarToggle || !sidebar || !menuButton) {
  throw new Error("The sidebar controls are incomplete.");
}

const syncSidebarAccessibility = () => {
  menuButton.setAttribute("aria-expanded", String(!sidebarToggle.checked));
};

const syncSidebarForViewport = () => {
  sidebarToggle.checked = mobileSidebarQuery.matches;
  syncSidebarAccessibility();
};

syncSidebarForViewport();
mobileSidebarQuery.addEventListener("change", syncSidebarForViewport);
sidebarToggle.addEventListener("change", syncSidebarAccessibility);
sidebar.addEventListener("click", (event) => {
  if (
    mobileSidebarQuery.matches &&
    event.target instanceof Element &&
    event.target.closest("label")
  ) {
    sidebarToggle.checked = true;
    syncSidebarAccessibility();
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  if (target.matches(".save-control")) {
    syncSaveControl(target);
    return;
  }

  if (target.matches('input[type="radio"][name="view"]')) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

// Filter Discover cards by their visible text.
const discoverSearch = document.getElementById("discover-search");
const discoverGrid = document.querySelector(".home-video-grid");
if (!discoverSearch || !discoverGrid) {
  throw new Error("The Discover search interface is incomplete.");
}

const discoverCards = Array.from(discoverGrid.children)
  .filter((child) => child.classList.contains("video-card"));
const searchEmptyState = discoverGrid.querySelector(".search-empty-state");
if (!searchEmptyState) {
  throw new Error("The Discover search results message is missing.");
}

for (let index = discoverCards.length - 1; index > 0; index--) {
  const swapIndex = Math.floor(Math.random() * (index + 1));
  [discoverCards[index], discoverCards[swapIndex]] = [
    discoverCards[swapIndex],
    discoverCards[index],
  ];
}
discoverGrid.replaceChildren(...discoverCards, searchEmptyState);

discoverSearch.addEventListener("input", () => {
  const query = discoverSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  discoverCards.forEach((card) => {
    const matches = card.textContent.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) {
      visibleCount += 1;
    }
  });

  searchEmptyState.hidden = visibleCount > 0;
  searchEmptyState.textContent = visibleCount
    ? ""
    : `No videos match "${discoverSearch.value.trim()}".`;
});

// Require confirmation before downloading a profile résumé.
document.querySelectorAll(".resume-link").forEach((link) => {
  const profileName = link.dataset.profileName;
  if (!profileName) {
    throw new Error("A resume download link is missing its profile name.");
  }

  link.addEventListener("click", (event) => {
    const confirmed = window.confirm(
      `Do you want to download ${profileName}'s resume?`,
    );
    if (!confirmed) {
      event.preventDefault();
    }
  });
});
