const modes = {
  dm: {
    title: "UFE Digital Marketing Studio",
    desc: "Run Digital Marketing labs, campaign briefs, SEO & performance analytics, and team deliverables integrated with academic schedules."
  },
  portal: {
    title: "Learning & Course Portal",
    desc: "Publish weekly schedules, track taught hours, share lecture resources, and organize complete course files in one workspace."
  },
  control: {
    title: "Control & Grading Engine",
    desc: "Handle exam sessions, paper custody logs, committee sign-offs, coefficients, control sheets, and immutable audit logs."
  },
  more: {
    title: "More SaaS Products (Scalable Suite)",
    desc: "Built as a multi-product suite so additional tools—internships, capstone hubs, analytics add-ons, and partner modules—plug in naturally."
  }
};

const modeBtns = document.querySelectorAll(".mode-btn");
const modeDetail = document.getElementById("modeDetail");

modeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    modeBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const item = modes[btn.dataset.mode];
    modeDetail.innerHTML = `<h4>${item.title}</h4><p>${item.desc}</p>`;
  });
});

const playBtn = document.getElementById("playDemoBtn");
const reelTitle = document.getElementById("reelTitle");
const reelDesc = document.getElementById("reelDesc");
let previewPlaying = false;

playBtn.addEventListener("click", () => {
  previewPlaying = !previewPlaying;
  if (previewPlaying) {
    playBtn.textContent = "❚❚";
    reelTitle.textContent = "Previewing: UFE DM Studio → Portal → Control → Suite";
    reelDesc.textContent = "Connect your real MP4 file or Vimeo/YouTube embed inside #videoStage to play live department & product showreels.";
  } else {
    playBtn.textContent = "▶";
    reelTitle.textContent = "UFE DM Suite — Platform Showreel";
    reelDesc.textContent = "Explore how Digital Marketing at UFE, Course Portals, Control, and future SaaS products work together.";
  }
});