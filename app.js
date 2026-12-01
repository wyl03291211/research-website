(() => {
  "use strict";
  const content = window.RESEARCH;
  const byId = id => document.getElementById(id);
  const put = (id, text) => { byId(id).textContent = text; };

  function textElement(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  const project = content.project;
  document.title = project.name + " · " + project.title.join(" ");
  document.querySelector('meta[name="description"]').content = content.abstract.summary;
  document.querySelector(".project-name").textContent = project.name;
  put("footer-credit", project.footer);
  document.querySelectorAll("[data-project-name]").forEach(element => { element.textContent = project.name; });
  byId("paper-title").replaceChildren(...project.title.map(line => textElement("span", line, "title-line")));
  document.querySelector(".authors").replaceChildren(...project.authors.map(row => {
    const paragraph = document.createElement("p");
    row.forEach(author => {
      const name = textElement("span", author.name, "author-name");
      if (author.affiliation) name.append(textElement("sup", author.affiliation));
      paragraph.append(name);
    });
    return paragraph;
  }));
  const affiliations = document.querySelector(".affiliations");
  const credits = [project.affiliations, project.authorNote].filter(Boolean);
  affiliations.replaceChildren(...credits.map(credit => textElement("p", credit)));
  affiliations.hidden = credits.length === 0;
  document.querySelectorAll(".resources button.resource").forEach((button, index) => {
    const url = [project.links.paper, project.links.arxiv, project.links.code][index];
    if (!url) return;
    const link = document.createElement("a");
    link.className = button.className;
    link.href = url;
    link.append(...button.childNodes);
    button.replaceWith(link);
  });
  if (project.hero.src) {
    const figure = document.querySelector(".hero-media");
    const stillImage = figure.querySelector("img");
    const media = project.hero.type === "video" ? document.createElement("video") : stillImage;
    if (media.tagName === "VIDEO") {
      media.muted = true;
      media.autoplay = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      media.loop = true;
      media.playsInline = true;
      media.preload = "metadata";
      if (project.hero.poster) media.poster = project.hero.poster;
      media.setAttribute("aria-label", project.hero.alt);
    } else {
      media.alt = project.hero.alt;
    }
    media.addEventListener("error", () => media.remove());
    if (media.getAttribute("src") !== project.hero.src) media.src = project.hero.src;
    if (media !== stillImage) stillImage.replaceWith(media);

    if (media.tagName === "IMG" && project.hero.motion) {
      const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
      const animation = document.createElement("video");
      animation.className = "hero-motion";
      animation.muted = true;
      animation.defaultMuted = true;
      animation.loop = true;
      animation.playsInline = true;
      animation.preload = "none";
      animation.setAttribute("aria-hidden", "true");
      animation.addEventListener("playing", () => {
        if (motionPreference.matches) return;
        animation.classList.add("is-playing");
      });
      const showStillImage = () => animation.classList.remove("is-playing");
      animation.addEventListener("pause", showStillImage);
      animation.addEventListener("error", showStillImage);
      figure.append(animation);

      function updatePlayback() {
        if (motionPreference.matches) {
          animation.pause();
          showStillImage();
          return;
        }
        if (!animation.hasAttribute("src")) animation.src = project.hero.motion;
        animation.play().catch(showStillImage);
      }
      motionPreference.addEventListener("change", updatePlayback);
      updatePlayback();
    }
  }
  project.institutions.forEach((institution, index) => {
    const slot = document.querySelectorAll(".logo-placeholder")[index];
    if (!slot) return;
    if (!institution.logo) {
      slot.setAttribute("aria-label", institution.name);
      slot.hidden = true;
      return;
    }
    const image = new Image();
    image.alt = institution.name;
    image.addEventListener("load", () => {
      slot.replaceChildren(image);
      slot.closest(".institutions").hidden = false;
    });
    image.src = institution.logo;
  });
  const cover = document.querySelector("main");
  document.querySelector(".replay").hidden = false;
  document.querySelector(".replay").addEventListener("click", () => {
    cover.classList.remove("entrance");
    void cover.offsetWidth;
    cover.classList.add("entrance");
  });

  byId("abstract-paragraphs").replaceChildren(...content.abstract.paragraphs.map(text => textElement("p", text)));
  const experiment = content.experiments;
  const gallery = byId("video-gallery");
  const demoNav = byId("demo-nav");
  const taskNames = new Map(experiment.tasks.map(task => [task.id, task.name]));
  let playingVideo;

  gallery.addEventListener("play", event => {
    if (playingVideo !== event.target) playingVideo?.pause();
    playingVideo = event.target;
  }, true);

  function videoCard(clip) {
    const taskName = taskNames.get(clip.task);
    const label = [taskName, clip.caption].filter(Boolean).join(" · ");
    const media = "assets/demo/" + clip.media;
    const card = document.createElement("figure");
    card.className = "video-card";
    if (clip.featured) card.classList.add("video-card-featured");

    const frame = document.createElement("div");
    frame.className = "video-card-media";
    const video = document.createElement("video");
    video.playsInline = true;
    video.preload = "none";
    video.poster = media + ".webp";
    video.src = media + ".mp4";
    video.setAttribute("aria-label", label);

    const start = textElement("button", "", "video-card-play");
    start.type = "button";
    start.setAttribute("aria-label", "Play " + label);
    const icon = textElement("span", "", "video-card-icon");
    icon.setAttribute("aria-hidden", "true");
    start.append(icon);
    start.addEventListener("click", () => {
      const moveFocus = document.activeElement === start;
      video.controls = true;
      start.hidden = true;
      if (moveFocus) video.focus({ preventScroll: true });
      video.play().catch(() => {});
    });

    const unavailable = textElement("div", "Video unavailable", "video-card-unavailable");
    unavailable.setAttribute("role", "status");
    unavailable.hidden = true;
    const openFile = textElement("a", "Open MP4");
    openFile.href = video.src;
    unavailable.append(openFile);
    video.addEventListener("error", () => {
      video.hidden = true;
      start.hidden = true;
      unavailable.hidden = false;
    });
    frame.append(video, start, unavailable);

    const caption = document.createElement("figcaption");
    caption.append(textElement("strong", taskName));
    if (clip.caption) caption.append(textElement("p", clip.caption));
    if (clip.note) caption.append(textElement("p", clip.note, "video-card-note"));
    card.append(frame, caption);
    return card;
  }

  function demoItem(clip) {
    const card = videoCard(clip);
    if (!clip.alternate) return card;

    const stack = document.createElement("div");
    stack.className = "video-stack";
    const disclosure = document.createElement("details");
    disclosure.className = "video-alternate";
    disclosure.append(textElement("summary", "Second lighting trial"), videoCard(clip.alternate));
    disclosure.addEventListener("toggle", () => {
      if (!disclosure.open) disclosure.querySelector("video").pause();
    });
    stack.append(card, disclosure);
    return stack;
  }

  demoNav.replaceChildren(...experiment.groups.map(group => {
    const link = textElement("a", group.nav);
    link.href = "#demo-" + group.id;
    return link;
  }));
  gallery.replaceChildren(...experiment.groups.map(group => {
    const section = document.createElement("section");
    section.className = "video-group";
    section.id = "demo-" + group.id;
    section.dataset.category = group.id;
    const heading = textElement("h3", group.title);
    heading.id = section.id + "-title";
    section.setAttribute("aria-labelledby", heading.id);
    const grid = document.createElement("div");
    grid.className = "video-grid";
    grid.append(...group.clips.map(demoItem));
    section.append(heading, grid);
    return section;
  }));


  const dialog = byId("media-dialog");
  const dialogContent = byId("dialog-content");
  const zoomFigure = byId("zoom-figure");

  function setFigureZoom(magnified) {
    dialogContent.classList.toggle("is-magnified", magnified);
    zoomFigure.setAttribute("aria-pressed", String(magnified));
    dialogContent.scrollTo(0, 0);
  }

  zoomFigure.addEventListener("click", () => {
    setFigureZoom(zoomFigure.getAttribute("aria-pressed") !== "true");
  });

  function openDialog(title, element) {
    put("dialog-title", title);
    dialogContent.replaceChildren(element);
    setFigureZoom(false);
    dialog.showModal();
    byId("close-dialog").focus();
  }
  const paperFigures = {
    overview: content.abstract.figure,
    method: content.method.figure,
    results: content.results.figure
  };
  document.querySelectorAll("[data-figure]").forEach(figure => {
    const details = paperFigures[figure.dataset.figure];
    const button = figure.querySelector(".figure-image");
    const image = button.querySelector("img");
    image.alt = details.alt;
    image.width = details.width;
    image.height = details.height;
    image.src = details.src;
    button.addEventListener("click", () => {
      const enlarged = new Image();
      enlarged.alt = details.alt;
      enlarged.src = details.src;
      openDialog(details.title, enlarged);
    });
  });
  byId("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    dialogContent.replaceChildren();
  });

  put("citation-code", content.citation);
  byId("copy-citation").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(content.citation);
      put("copy-status", "Citation copied.");
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(byId("citation-code"));
      selection.removeAllRanges();
      selection.addRange(range);
      put("copy-status", "Citation selected. Press Ctrl+C or Command+C to copy.");
    }
  });
  const sectionLinks = [...document.querySelectorAll(".nav-links a")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(link => {
          if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-15% 0px -60% 0px" });
    sectionLinks.forEach(link => observer.observe(document.querySelector(link.hash)));
  }
})();
