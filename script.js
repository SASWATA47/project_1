function convertMarkdown() {
    const input = document.getElementById("markdown-input").value;
    let str = input.split("\n");
    let result = "";

    for (let line of str) {
        let html = line;
        if (/^\s*###\s+/.test(html)) {
            html = html.replace(/^\s*###\s+(.*)/, "<h3>$1</h3>");
        } else if (/^\s*##\s+/.test(html)) {
            html = html.replace(/^\s*##\s+(.*)/, "<h2>$1</h2>");
        } else if (/^\s*#\s+/.test(html)) {
            html = html.replace(/^\s*#\s+(.*)/, "<h1>$1</h1>");
        }
        else if (/^\s*>\s+/.test(html)) {
            html = html.replace(/^\s*>\s+(.*)/, "<blockquote>$1</blockquote>");
        }
        html = html.replace(
            /!\[([^\]]+)\]\(([^)]+)\)/g,
            '<img alt="$1" src="$2">'
        );
        html = html.replace(
            /\[([^\]]+)\]\(([^)]+)\)/g,
            '<a href="$2">$1</a>'
        );
        html = html.replace(
            /(\*\*|__)(.*?)\1/g,
            "<strong>$2</strong>"
        );
        html = html.replace(
            /(\*|_)(.*?)\1/g,
            "<em>$2</em>"
        );

        result += html;
    }

    return result;
}
const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

markdownInput.addEventListener("input", () => {
    const converted = convertMarkdown();
    htmlOutput.textContent = converted;
    preview.innerHTML = converted;
});
