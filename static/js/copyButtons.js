(() => {
    function setupCopyButton(buttonId, containerId) {
        const button = document.getElementById(buttonId);
        const container = document.getElementById(containerId);

        if (!button || !container) return;

        const paragraph = container.querySelector("p");
        if (!paragraph) return;

        const text = paragraph.textContent.trim();

        let timeout;

        button.addEventListener("click", async () => {
            try {
                    await navigator.clipboard.writeText(text);

                    clearTimeout(timeout);
                    button.classList.add("is-copied");

                    timeout = setTimeout(() => {
                        button.classList.remove("is-copied");
                }, 5000);

            } catch (err) {
                console.error("Failed to copy:", err);
        }
    });
    }


    setupCopyButton("copyBitcoinButton", "donation-links-bitcoin");
    setupCopyButton("copySolanaButton", "donation-links-solana");
    setupCopyButton("copyUSDCButton", "donation-links-usdc");
    setupCopyButton("copyEmailButton", "contact-page-email-section");
})();
