document.addEventListener("alpine:init", () => {
  Alpine.store("theme", {
    dark: localStorage.getItem("theme") === "dark",
    toggle() {
      this.dark = !this.dark;
      localStorage.setItem("theme", this.dark ? "dark" : "light");
      document.documentElement.classList.toggle("dark", this.dark);
    },
  });
});

const theme = localStorage.getItem("theme");
if (theme === "dark") {
  document.documentElement.classList.add("dark");
}
