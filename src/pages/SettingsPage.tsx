import { useState } from "react";
import { NewsSettingsModal } from "../components/NewsSettingsModal";
// import { ThemeSettingsModal } from "../components/ThemeSettingsModal";

export function SettingsPage() {
  const [openModal, setOpenModal] = useState<"news" | null>(null);
  function handleClose() {
    setOpenModal(null);
  }

  return (
    <div className="settingNavigation">
      <button onClick={() => setOpenModal("news")}>News</button>
      {openModal === "news" && <NewsSettingsModal onClose={handleClose} />}
      {/* <button onClick={() => setOpenModal("theme")}>Theme</button>
            {openModal === "theme" && <ThemeSettingsModal onClose={handleClose} />} */}
    </div>
  );
}
